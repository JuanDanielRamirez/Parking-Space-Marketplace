// server.js
const { Server } = require("socket.io");
const io = new Server(4000, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  socket.on("chat_message", (msg) => {
    io.emit("chat_message", msg);
  });
});