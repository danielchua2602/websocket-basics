import { Server } from "socket.io";

// html comes from local file, server hosted on port 8008
const io = new Server(8008, {
  cors: { origin: "*" },
});

var total_sum = 0;

io.on("connection", (socket) => {
  console.log(`A user connected. socket id = ${socket.id}`);

  // listens for event 'chat message' from client
  socket.on("message", (msg) => {
    console.log(`Message received: ${msg}`);

    //   io.emit(...)                -> send to ALL connected clients
    //   socket.emit(...)            -> send back to ONLY the sender
    //   socket.broadcast.emit(...)  -> send to everyone EXCEPT the sender
    io.emit("message", msg);
  });

  socket.on("sum", (value) => {
    if (!Number.isFinite(value)) console.log(`Invalid number, ${value}`);

    io.emit("sum", (total_sum += value));
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected. socket id = ${socket.id}`);
  });
});

console.log("Chat server (socket.io) running on port 8008");
