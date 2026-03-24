const fs = require("fs");
const path = "./database/database.json";
const {successRes, errourRes} = require('../middleware/responde.js');

const getAllUsers = (req, res) => {
    if(!getdb().users) return errourRes(res, 400, "get all users");
        successRes(res, 200, "get all wallet", getdb().users)
}

const getUser = (req, res) =>{
    const db = getdb();
    let id = Number(req.params.id);
    let user = db.users.find(u => u.id === id);
    if(!user) 
        return errourRes(res, 400, "get user");
    successRes(res, 200, "get wallet", wallet);
}

const deleteUser = (req, res) =>{
    const db = getdb();
    let id = Number(req.params.id);
    let user = db.users.find(u => u.id === id);
    if(!user) 
        return errourRes(res, 400, "delete user");

    //delete it and them wallets
    let newdb = {
        users: db.users.filter(u => u.id !== id),
        wallets: db.wallets.filter(w => w.userId !== id)
    }
    fs.writeFileSync(path, JSON.stringify(newdb, null, 2));
    successRes(res, 200, "delete user");
}

const AddUser = (req, res) =>{
    if(!req.body.name)
        return errourRes(res, 400, "add user");

    
    let user = {
        id: getId(),
        name: req.body.name,
    }

    let db = getdb();
    db.users.push(user);
    db.wallets.push({id: Date.now(), userName: user.name, userId: user.id, sold: 0});

    //save db part
    fs.writeFileSync(path, JSON.stringify(db, null, 2));
    successRes(res, 200, "add user", user);
}


//helpeer function ----------------------
const getdb = () => {
    let data = fs.readFileSync(path, 'utf-8');
    return JSON.parse(data);
}

function getId() {
    let db = getdb();
    if(db.users.length === 0) return 1;
    return db.users[db.users.length - 1].id + 1;
}

module.exports = {AddUser, deleteUser, getUser, getAllUsers }