const express = require('express');
const userR = express.Router();
const {AddUser, deleteUser, getAllUsers, getUser} = require("../controllers/users.controller");
const {errorHandler} = require('../middleware/errorHandler.js');

userR.get("/:id", getUser);
userR.get("/", getAllUsers);
userR.post("/", AddUser);
userR.delete("/:id", deleteUser);
userR.use(errorHandler);

module.exports = userR;