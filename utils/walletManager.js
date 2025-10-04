// utils/walletManager.js
const { ethers } = require("ethers");

class WalletManager {
    constructor() {
        this.wallets = [];
    }

    addWallet(privateKey) {
        const wallet = new ethers.Wallet(privateKey);
        this.wallets.push(wallet);
    }

    getWallet(index) {
        return this.wallets[index];
    }

    getAllWallets() {
        return this.wallets;
    }
}

module.exports = new WalletManager();
