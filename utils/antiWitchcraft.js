// utils/antiWitchcraft.js
const { delay } = require("./utils");

const MAX_TXS_PER_MINUTE = 10; // 每分钟最多交易次数

let txCount = 0;
let lastTxTime = Date.now();

function delayTransaction() {
    const now = Date.now();
    if (now - lastTxTime < 60000) {
        if (txCount >= MAX_TXS_PER_MINUTE) {
            console.log("Too many transactions, waiting...");
            return delay(60000 - (now - lastTxTime)); // 等待剩余时间
        }
    } else {
        txCount = 0; // 重置交易次数
    }
    lastTxTime = now;
    txCount++;
}

module.exports = {
    delayTransaction,
};
