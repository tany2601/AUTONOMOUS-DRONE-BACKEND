// src/routes/container.routes.js
const express = require("express");
const router = express.Router();

const {
  createContainer,
  getContainers,
} = require("../controllers/container.controller");
const { scanContainer } = require("../controllers/container.controller");
const { getScans } = require("../services/container.service");

router.post("/", createContainer);     // Generate
router.get("/", getContainers);        // Fetch
router.post("/scan", scanContainer);
router.get("/scans", getScans);

module.exports = router;