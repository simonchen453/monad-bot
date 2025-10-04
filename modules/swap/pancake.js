// modules/swap/pancake.js
const { ethers } = require("ethers");
const logger = require("../../utils/logger");

class PancakeSwap {
    constructor(wallet) {
        this.wallet = wallet;
        this.provider = new ethers.providers.JsonRpcProvider("<RPC_URL>");
        this.router = new ethers.Contract("<ROUTER_CONTRACT_ADDRESS>", ["function swapExactTokensForTokens()"], this.provider);
    }

    async swapTokens(amountIn, amountOutMin, path, to) {
        const tx = await this.router.swapExactTokensForTokens(amountIn, amountOutMin, path, to, Date.now() + 3600);
        logger.info(`PancakeSwap swap transaction sent: ${tx.hash}`);
        await tx.wait();
        logger.info(`PancakeSwap swap completed: ${tx.hash}`);
    }
}

module.exports = PancakeSwap;
