export function socketManager(io) {

    io.on("connection", (socket) => {
  
      console.log("User connected:", socket.id);
  
      socket.on("join_room", ({ roomId, username }) => {
  
        socket.join(roomId);
  
        io.to(roomId).emit("player_joined", {
          id: socket.id,
          username: username,
        });
  
        console.log(`${username} joined ${roomId}`);
      });
  
      socket.on("send_message", ({ roomId, message }) => {
  
        io.to(roomId).emit("receive_message", {
          sender: socket.id,
          message,
        });
  
      });
  
      socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
      });
  
    });
  
  }