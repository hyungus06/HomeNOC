import ping from "ping";

const host = "192.168.0.1";
const interval = 1000;

let sent = 0;
let succeeded = 0;
let completed = 0;
let totalResponseTime = 0;
let measuredResponses = 0;

function printSummary() {
    const failed = sent - succeeded;
    const packetLoss = sent > 0 ? (failed / sent) * 100 : 0;
    const average = measuredResponses > 0
        ? `${(totalResponseTime / measuredResponses).toFixed(2)}ms`
        : "N/A";

    console.log(`\n--- ${host} Ping統計 ---`);
    console.log(`送信回数: ${sent}回 | 成功回数: ${succeeded}回 | 失敗回数: ${failed}回`);
    console.log(`パケットロス率: ${packetLoss.toFixed(2)}%`);
    console.log(`平均応答時間: ${average}`);
}

async function checkPing() {
    const timestamp = new Date().toTimeString().slice(0, 8);

    sent++;
    try {
        const result = await ping.promise.probe(host, {
            timeout: 2,
        });

        if (result.alive) {
            succeeded++;
            if (typeof result.time === "number" && Number.isFinite(result.time)) {
                totalResponseTime += result.time;
                measuredResponses++;
            }
            console.log(`[${timestamp}] ${host} | ONLINE | ${result.time}ms`);
        } else {
            console.log(`[${timestamp}] ${host} | OFFLINE`);
        }
    } catch (error) {
        console.error(`[${timestamp}] ERROR`, error);
    } finally {
        completed++;
        if (stopping && completed === sent) {
            printSummary();
        }
    }
}

let stopping = false;
const timer = setInterval(checkPing, interval);
process.once("SIGINT", () => {
    stopping = true;
    clearInterval(timer);
    if (completed === sent) {
        printSummary();
    }
});

checkPing();
