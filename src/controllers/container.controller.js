const Container = require("../models/container.model");
const Scan = require("../models/scan.model");

let ioInstance;

// 🔌 Inject socket
exports.setIO = (io) => {
  ioInstance = io;
};

// src/controllers/container.controller.js
const service = require("../services/container.service");

// CREATE (Generate page)
exports.createContainer = async (req, res) => {
  try {
    const data = await service.createContainer(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET ALL
exports.getContainers = async (req, res) => {
  const data = await service.getAllContainers();
  res.json(data);
};

// 📡 SCAN (Drone hits this)
exports.scanContainer = async (req, res) => {
  const { id } = req.body;

  const container = await Container.findOne({ id });

  if (!container) {
    return res.status(404).json({ message: "Container not found" });
  }

  const scan = new Scan({
    containerId: id,
    data: container,
    scannedBy: "drone-1",
  });

  await scan.save();

  res.json(scan);
};