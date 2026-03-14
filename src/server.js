import { app } from "./app.js";
import mongoose from "mongoose";
import "dotenv/config.js";
import http from "http";
import { Server } from "socket.io";
import { socketManager } from "./sockets/socketManager.js";

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("The DB is connected");
  } catch (error) {
    console.log("The DB is not connected");
    process.exit(1);
  }
}

async function main() {
  await connectDB();

  const port = process.env.PORT || 5000;

  const server = http.createServer(app);

  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  socketManager(io);

  server.listen(port, () => {
    console.log(`The server runs on port: ${port}`);
  });
}

main();