const fs = require("fs");
const path = "./database/database.json";
const {successRes, errourRes} = require('../middleware/responde.js');

const getAllWallets= (req, res) => {
    if(!getdb().wallets) return errourRes(res, 400, "get all wallets");
    successRes(res, 200, "get all wallet", getdb().wallets)
}
const getWallet = (req, res) =>{
    const db = getdb();
    let id = Number(req.params.id);
    let wallet = db.wallets.find(u => u.id === id);
    if(!wallet) 
        return errourRes(res, 400, "get wallet");
    successRes(res, 200, "get wallet", wallet);
}

const deleteWallet = (req, res) =>{
    const db = getdb();
    let id = Number(req.params.id);
    let el = db.wallets.find(u => u.id === id);
    if(!el) 
        return errourRes(res, 400, "delete wallet");

    //delete it and them wallets
    let newdb = {
        wallets: db.wallets.filter(w => w.id !== id)
    }
    fs.writeFileSync(path, JSON.stringify(newdb, null, 2));
    successRes(res, 200, "delete wallet");
}

const addWallet = (req, res) =>{
    let userId = Number(req.params.id);

    let db = getdb();
    let user = db.users.find(u => u.id === userId);
    if(!user){
        return errourRes(res, 400, "add wallet");
    }

    let w = {
        id: Date.now(),
        userName: user.name,
        userId: userId,
        sold: 0
    };
    
    db.wallets.push(w);
    
    // Save database
    fs.writeFileSync(path, JSON.stringify(db, null, 2));
    successRes(res, 200, "add wallet", w);
}

const withdraw = (req, res) =>{
    const walletId = req.body.walletId;
    const amount = req.body.amount;
    let db = getdb();
    let i = db.wallets.findIndex(w => w.id ===walletId && w.sold >= amount)
    if(i == -1 || amount < 0)
        return errourRes(res, 400, "withdraw");
    let wallet = db.wallets[i];
    db = saveOp(wallet, amount, "withdraw");
    db.wallets[i].sold -= amount;
    fs.writeFileSync(path, JSON.stringify(db, null, 2));
    successRes(res, 200, "withdraw");
}

const deposite = (req, res) =>{
    const walletId = req.body.walletId;
    const amount = req.body.amount;
    let db = getdb();
    let i = db.wallets.findIndex(w => w.id === walletId)
    if(i == -1 || !amount || amount <= 0)
        return errourRes(res, 400, "deposite")
    let wallet =db.wallets[i];
    db = saveOp(wallet, amount, "deposite");
    db.wallets[i].sold += amount;
    
    fs.writeFileSync(path, JSON.stringify(db, null, 2));
    successRes(res, 200, "deposite");
}


//helpeer function ----------------------
const getdb = () => {
    let data = fs.readFileSync(path, 'utf-8');
    return JSON.parse(data);
}

const saveOp = (wallet, amount, op) => {
    let db  = getdb();
    let hst = {
        userId: wallet.userId,
        walletId: wallet.id,
        operation: op ,
        amount: amount
    }
    db.history.push(hst);
    return db;
}

module.exports = {addWallet, deleteWallet, getAllWallets, getWallet, withdraw, deposite};