import ping from "ping";

const host = "192.168.0.1";
const interval = 1000;
const timeout = 2;

let sent = 0;
let received = 0;
let min = Infinity;
let max = 0;
let total = 0;
let samples = 0;

function getLoss(): string {
    let returnLossValue: string;

    if (sent > 0) {
        returnLossValue = (((sent - received) / sent) * 100).toFixed(2) + "%";
    } else {
        returnLossValue = "0.00%";
    }
    return returnLossValue;
}

function getAverage(): string {
    let returnAverageValue: string;

    if (samples > 0) {
        returnAverageValue = (total / samples).toFixed(1) + "ms";
    } else {
        returnAverageValue = "--";
    }
    return returnAverageValue;
}

function printHeader() {
    console.log(`\n${"-".repeat(22)} HomeNOC ${"-".repeat(22)}`);
    console.log(
        `Target: ${host} | Interval: ${interval / 1000}s | Timeout: ${timeout}s`,
    );

    console.log(`${".".repeat(53)}\n`);
}

async function checkPing() {
    const timestamp = new Date().toTimeString().slice(0, 8);

    let status = "TIMEOUT";
    let roundTripTime = "--";

    try {
        const result = await ping.promise.probe(host, { timeout });

        sent++;

        if (result.alive) {
            received++;
            status = "ONLINE";

            if (
                typeof result.time === "number" &&
                Number.isFinite(result.time)
            ) {
                const latency = result.time;

                roundTripTime = `${latency}ms`;

                min = Math.min(min, latency);
                max = Math.max(max, latency);
                total += latency;
                samples++;
            }
        }
    } catch (error) {
        status = "ERROR";
        console.error(error);
    }
    console.log(
        `TIME: ${timestamp.padEnd(12)}`,
        `STATUS: ${status.padEnd(12)}`,
        `RTT: ${roundTripTime.padEnd(10)}`,
        `MIN: ${(samples > 0 ? `${min}ms` : "--").padEnd(10)}`,
        `AVG: ${getAverage().padEnd(10)}`,
        `MAX: ${(samples > 0 ? `${max}ms` : "--").padEnd(10)}`,
        `LOSS: ${getLoss()}`,
    );
}

printHeader();

checkPing();

setInterval(checkPing, interval);
