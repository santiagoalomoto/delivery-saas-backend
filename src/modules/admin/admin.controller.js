import {
  getDashboardStatsService,
  getAllUsersService
} from "./admin.service.js";

export const getDashboardStatsController =
  async (req, res, next) => {
    try {
      const stats =
        await getDashboardStatsService();

      res.json({
        success: true,
        stats
      });
    } catch (error) {
      next(error);
    }
  };

export const getAllUsersController =
  async (req, res, next) => {
    try {
      const users =
        await getAllUsersService();

      res.json({
        success: true,
        users
      });
    } catch (error) {
      next(error);
    }
  };