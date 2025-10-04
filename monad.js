// monad.js
const walletManager = require("./utils/walletManager");
const PancakeSwap = require("./modules/swap/pancake");
const logger = require("./utils/logger");
const { delayTransaction } = require("./utils/antiWitchcraft");

(async function main() {
    // 初始化钱包
    walletManager.addWallet("<PRIVATE_KEY_1>");
    walletManager.addWallet("<PRIVATE_KEY_2>");
    const wallets = walletManager.getAllWallets();

    for (let wallet of wallets) {
        const pancake = new PancakeSwap(wallet);

        // 延迟交易，防止恶意攻击
        delayTransaction();

        // 示例：执行pancake交易
        await pancake.swapTokens("1000000000000000000", "500000000000000000", ["<TOKEN_ADDRESS_1>", "<TOKEN_ADDRESS_2>"], wallet.address);
    }

    logger.info("自动化脚本执行完毕");
})();
