const express = require('express');
const userR = express.Router();
const {AddUser, deleteUser, getAllUsers, getUser} = require("../controllers/users.controller");

userR.get("/:id", getUser);
userR.get("/", getAllUsers);
userR.post("/", AddUser);
userR.delete("/:id", deleteUser);

module.exports = userR;