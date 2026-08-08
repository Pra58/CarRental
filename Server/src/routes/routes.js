const express = require("express");

const routes = express.Router();

const { Register, Login } = require("../model/controller/controller");

routes.post("/register", Register);
routes.post("/login", Login);

module.exports = routes;