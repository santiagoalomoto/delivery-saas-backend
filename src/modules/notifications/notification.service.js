import {
  createNotificationRepository,
  getNotificationsRepository,
  markNotificationReadRepository
} from "./notification.repository.js";

export const createNotificationService =
  async (body) => {
    return createNotificationRepository(
      body
    );
  };

export const getNotificationsService =
  async (userId) => {
    return getNotificationsRepository(
      userId
    );
  };

export const markNotificationReadService =
  async (id) => {
    return markNotificationReadRepository(
      id
    );
  };