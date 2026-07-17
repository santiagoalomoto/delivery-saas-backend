export const notificationSocket = (
  io,
  socket
) => {
  socket.on("send-notification", (data) => {
    io.emit("receive-notification", data);
  });
};