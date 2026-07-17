export const orderSocket = (io, socket) => {
  socket.on("join-order-room", (orderId) => {
    socket.join(orderId);
  });

  socket.on(
    "order-status-update",
    (data) => {
      io.to(data.orderId).emit(
        "receive-order-status",
        data
      );
    }
  );
};