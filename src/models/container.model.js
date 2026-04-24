const mongoose = require("mongoose");

const containerSchema = new mongoose.Schema({
  id: { type: String, unique: true },

  name: String,
  category: String,
  weight: String,
  source: String,
  destination: String,
  position: String,
  shippingDate: String,
  expiryDate: String,

  qrData: String,

  scannedAt: Date,
  scannedBy: String,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Container", containerSchema);