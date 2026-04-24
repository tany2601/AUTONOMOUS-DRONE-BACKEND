const { setIO } = require("../controllers/container.controller");

module.exports = (io) => {
  setIO(io);

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
  });
};