const mongoose = require("mongoose");

const scanSchema = new mongoose.Schema({
    containerId: String,
    data: {
        type: mongoose.Schema.Types.Mixed, // ✅ important
    },

    scannedAt: {
        type: Date,
        default: Date.now,
    },

    scannedBy: String,
});

module.exports = mongoose.model("Scan", scanSchema);