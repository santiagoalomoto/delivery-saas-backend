import http from "http";

import app from "./app.js";

import { Server } from "socket.io";

import { env } from "./config/env.js";

import { orderSocket } from "./sockets/order.socket.js";

import { driverSocket } from "./sockets/driver.socket.js";

import { notificationSocket } from "./sockets/notification.socket.js";

const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: env.clientUrl,
    credentials: true
  }
});

io.on("connection", (socket) => {
  console.log(
    "Socket connected:",
    socket.id
  );

  orderSocket(io, socket);

  driverSocket(io, socket);

  notificationSocket(io, socket);

  socket.on("disconnect", () => {
    console.log(
      "Socket disconnected:",
      socket.id
    );
  });
});

server.listen(env.port, () => {
  console.log(
    `Server running on port ${env.port}`
  );
});