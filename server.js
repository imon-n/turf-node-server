// server.js
const express = require("express");
const http = require("http");
const cors = require("cors")
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json()); // must be before app.post()

const io = new Server(server, {
  cors: { origin: "*" },
});

app.get("/", (req, res) => {
  res.send("Server Running");
});

// POST route to receive IP from client
app.post("/api/send-ip", (req, res) => {
  const { ip } = req.body;
  console.log("Received -+ IP address from client:", ip);
  res.json({ message: "IP received successfully", ip });
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  // Python event
  socket.on("bestFrame", (frame) => {
    console.log("Best frame received from Python");
    io.emit("bestFrame", frame); 
  });
  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

const PORT = 5000;

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});