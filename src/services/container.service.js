// src/services/container.service.js
const Container = require("../models/container.model");
const Scan = require("../models/scan.model");

exports.createContainer = async (data) => {
  const exists = await Container.findOne({ id: data.id });
  if (exists) {
    throw new Error("Container already exists");
  }

  // 🔥 generate qrData automatically
  const qrData = JSON.stringify(data);

  const container = new Container({
    ...data,
    qrData,
  });

  return await container.save();
};

exports.getAllContainers = async () => {
  return await Container.find().sort({ createdAt: -1 });
};

exports.getScans = async (req, res) => {
  const scans = await Scan.find().sort({ scannedAt: -1 });
  res.json(scans);
};