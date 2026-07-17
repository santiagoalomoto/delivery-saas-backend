import {
  createDriverRepository,
  getDriversRepository,
  updateDriverLocationRepository,
  getAvailableDriversRepository,
  updateDriverAvailabilityRepository
} from "./driver.repository.js";
import { prisma } from "../../config/db.js";

export const createDriverService = async (body, user) => {
  const existingDriver = await prisma.driver.findUnique({
    where: { userId: user.id }
  });
  if (existingDriver) {
    throw new Error("Driver profile already exists");
  }
  return createDriverRepository({
    userId: user.id,
    vehicle: body.vehicle
  });
};

export const getDriversService = async () => {
  return getDriversRepository();
};

export const getDriverProfileService = async (user) => {
  const driver = await prisma.driver.findUnique({
    where: { userId: user.id },
    include: {
      user: true,
      orders: true
    }
  });
  if (!driver) {
    throw new Error("Driver profile not found");
  }
  return driver;
};

export const updateDriverLocationService = async (user, latitude, longitude) => {
  const driver = await prisma.driver.findUnique({
    where: { userId: user.id }
  });
  if (!driver) {
    throw new Error("Driver profile not found");
  }
  return updateDriverLocationRepository(driver.id, latitude, longitude);
};

export const getAvailableDriversService = async () => {
  return getAvailableDriversRepository();
};

export const updateDriverAvailabilityService = async (id, available) => {
  return updateDriverAvailabilityRepository(id, available);
};