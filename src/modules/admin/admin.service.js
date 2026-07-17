import {
  getDashboardStatsRepository,
  getAllUsersRepository
} from "./admin.repository.js";

export const getDashboardStatsService =
  async () => {
    return getDashboardStatsRepository();
  };

export const getAllUsersService =
  async () => {
    return getAllUsersRepository();
  };