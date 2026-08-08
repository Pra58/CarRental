const express = require("express");
require("dotenv").config();

const connectDB = require("./model/config/db");
const authController = require("./routes/routes");

const app = express();

app.use(express.json());

connectDB();

app.use("/api", authController);

module.exports = app;