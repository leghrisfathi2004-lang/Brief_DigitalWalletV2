const express = require('express');
const walletR = express.Router();
const {addWallet, getWallet, deleteWallet, getAllWallets, withdraw, deposite} = require('../controllers/wallets.controller');
const { errorHandler } = require('../middleware/errorHandler');

walletR.get("/:id", getWallet);
walletR.get("/", getAllWallets);
walletR.delete("/:id", deleteWallet);
walletR.post("/withdraw", withdraw);
walletR.post("/deposite", deposite);
walletR.post("/:id", addWallet);
walletR.use(errorHandler);

module.exports = walletR;