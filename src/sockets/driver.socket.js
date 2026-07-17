export const driverSocket = (
  io,
  socket
) => {
  socket.on(
    "driver-location-update",
    (data) => {
      io.emit(
        "receive-driver-location",
        data
      );
    }
  );

  socket.on(
    "driver-online",
    (driverId) => {
      socket.join(
        `driver-${driverId}`
      );
    }
  );
};