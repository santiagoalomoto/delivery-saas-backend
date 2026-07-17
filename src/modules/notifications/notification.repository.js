import { prisma } from "../../config/db.js";

export const createNotificationRepository =
  async (data) => {
    return prisma.notification.create({
      data
    });
  };

export const getNotificationsRepository =
  async (userId) => {
    return prisma.notification.findMany({
      where: {
        userId
      },
      orderBy: {
        createdAt: "desc"
      }
    });
  };

export const markNotificationReadRepository =
  async (id) => {
    return prisma.notification.update({
      where: {
        id
      },
      data: {
        read: true
      }
    });
  };