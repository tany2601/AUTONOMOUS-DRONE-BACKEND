const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const containerRoutes = require("./routes/container.routes");

const app = express();

app.use(cors());
app.use(express.json());
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI);

app.use("/containers", containerRoutes);

module.exports = app;