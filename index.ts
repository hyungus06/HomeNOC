import ping from "ping";

const host = "192.168.0.1";
const interval = 1000;

async function checkPing() {
    const timestamp = new Date().toTimeString().slice(0, 8);

    try {
        const result = await ping.promise.probe(host, {
            timeout: 2,
        });

        if (result.alive) {
            console.log(`[${timestamp}] ${host} | ONLINE | ${result.time}ms`);
        } else {
            console.log(`[${timestamp}] ${host} | OFFLINE`);
        }
    } catch (error) {
        console.error(`[${timestamp}] ERROR`, error);
    }
}

checkPing();
setInterval(checkPing, interval);
