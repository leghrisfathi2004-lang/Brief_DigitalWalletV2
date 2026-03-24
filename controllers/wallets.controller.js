const fs = require("fs");
const path = "./database/database.json";

const getAllWallets= (req, res) => {
    res.status(200).json(getdb().wallets);
}
const getWallet = (req, res) =>{
    const db = getdb();
    let id = Number(req.params.id);
    let wallet = db.wallets.find(u => u.id === id);
    if(!wallet) 
        return res.status(404).json({message: "wallet not found to get"})

    
    res.status(200).json(wallet);
}

const deleteWallet = (req, res) =>{
    const db = getdb();
    let id = Number(req.params.id);
    let el = db.wallets.find(u => u.id === id);
    if(!el) 
        return res.status(404).json({message: "wallet not found to delete"})

    //delete it and them wallets
    let newdb = {
        wallets: db.wallets.filter(w => w.id !== id)
    }
    fs.writeFileSync(path, JSON.stringify(newdb, null, 2));
    res.status(200).json({message: 'wallet deleted successfully'});
}

const addWallet = (req, res) =>{
    let userId = Number(req.params.id);

    let db = getdb();
    let user = db.users.find(u => u.id === userId);
    if(!user){
        return res.status(400).json({message: 'correct user id is required to add new wallet!'})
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
    res.status(200).json({message:`wallet add successfully to user : ${user.name}`});
}

const withdraw = (req, res) =>{
    const walletId = req.body.walletId;
    const amount = req.body.amount;
    let db = getdb();
    let i = db.wallets.findIndex(w => w.id ===walletId && w.sold >= amount)
    if(i == -1 || amount < 0)
        return res.status(400).json({ message: "Wallet not found or dosnt have the amount required"});
    let wallet = db.wallets[i];
    db = saveOp(wallet, amount, "withdraw");
    db.wallets[i].sold -= amount;
    fs.writeFileSync(path, JSON.stringify(db, null, 2));
    res.status(200).json({message: "sold withdrawn successfully" });
}

const deposite = (req, res) =>{
    const walletId = req.body.walletId;
    const amount = req.body.amount;
    let db = getdb();
    let i = db.wallets.findIndex(w => w.id === walletId)
    if(i == -1 || !amount || amount <= 0)
        return res.status(400).json({ message: "Wallet not found for deposite"});
    let wallet =db.wallets[i];
    db = saveOp(wallet, amount, "deposite");
    db.wallets[i].sold += amount;
    
    fs.writeFileSync(path, JSON.stringify(db, null, 2));
    res.status(200).json({ message: "sold deposited successfully" });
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