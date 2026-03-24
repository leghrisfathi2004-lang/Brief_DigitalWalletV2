const fs = require("fs");
const path = "./database/database.json";

const getAllUsers = (req, res) => {
    res.status(200).json(getdb().users);
}

const getUser = (req, res) =>{
    const db = getdb();
    let id = Number(req.params.id);
    let user = db.users.find(u => u.id === id);
    if(!user) 
        return res.status(404).json({message: "user not found to get"})

    
    res.status(200).json(user);
}

const deleteUser = (req, res) =>{
    const db = getdb();
    let id = Number(req.params.id);
    let user = db.users.find(u => u.id === id);
    if(!user) 
        return res.status(404).json({message: "user not found to delete"})

    //delete it and them wallets
    let newdb = {
        users: db.users.filter(u => u.id !== id),
        wallets: db.wallets.filter(w => w.userId !== id)
    }
    fs.writeFileSync(path, JSON.stringify(newdb, null, 2));
    res.status(200).json({message: 'user deleted successfully'});
}

const AddUser = (req, res) =>{
    if(!req.body.name)
        return res.status(400).json({message: 'name is required to add new user!'})

    
    let user = {
        id: getId(),
        name: req.body.name,
    }

    let db = getdb();
    db.users.push(user);
    db.wallets.push({id: Date.now(), userName: user.name, userId: user.id, sold: 0});

    //save db part
    fs.writeFileSync(path, JSON.stringify(db, null, 2));
    res.status(201).json({message: 'user with wallet created successfully'})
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

module.exports = {AddUser, deleteUser, getUser, getAllUsers};