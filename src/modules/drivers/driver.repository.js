import { prisma } from "../../config/db.js";

export const createDriverRepository =
  async (data) => {
    return prisma.driver.create({
      data,
      include: {
        user: true
      }
    });
  };

export const getDriversRepository =
  async () => {
    return prisma.driver.findMany({
      include: {
        user: true,
        orders: true
      }
    });
  };

export const updateDriverLocationRepository =
  async (id, latitude, longitude) => {
    return prisma.driver.update({
      where: {
        id
      },
      data: {
        latitude,
        longitude
      }
    });
  };

export const getAvailableDriversRepository =
  async () => {
    return prisma.driver.findMany({
      where: {
        available: true
      },
      include: {
        user: true
      }
    });
  };

export const updateDriverAvailabilityRepository =
  async (id, available) => {
    return prisma.driver.update({
      where: {
        id
      },
      data: {
        available
      }
    });
  };