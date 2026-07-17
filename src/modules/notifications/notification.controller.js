import {
  createNotificationService,
  getNotificationsService,
  markNotificationReadService
} from "./notification.service.js";

export const createNotificationController =
  async (req, res, next) => {
    try {
      const notification =
        await createNotificationService(
          req.body
        );

      res.status(201).json({
        success: true,
        notification
      });
    } catch (error) {
      next(error);
    }
  };

export const getNotificationsController =
  async (req, res, next) => {
    try {
      const notifications =
        await getNotificationsService(
          req.user.id
        );

      res.json({
        success: true,
        notifications
      });
    } catch (error) {
      next(error);
    }
  };

export const markNotificationReadController =
  async (req, res, next) => {
    try {
      const notification =
        await markNotificationReadService(
          req.params.id
        );

      res.json({
        success: true,
        notification
      });
    } catch (error) {
      next(error);
    }
  };