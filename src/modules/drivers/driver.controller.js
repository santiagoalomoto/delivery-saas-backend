import {
  createDriverService,
  getDriversService,
  getDriverProfileService,
  updateDriverLocationService,
  getAvailableDriversService,
  updateDriverAvailabilityService
} from "./driver.service.js";

export const createDriverController = async (req, res, next) => {
  try {
    const driver = await createDriverService(req.body, req.user);
    res.status(201).json({ success: true, driver });
  } catch (error) {
    next(error);
  }
};

export const getDriversController = async (req, res, next) => {
  try {
    const drivers = await getDriversService();
    res.json({ success: true, drivers });
  } catch (error) {
    next(error);
  }
};

export const getDriverProfileController = async (req, res, next) => {
  try {
    const driver = await getDriverProfileService(req.user);
    res.json({ success: true, driver });
  } catch (error) {
    next(error);
  }
};

export const updateDriverLocationController = async (req, res, next) => {
  try {
    const driver = await updateDriverLocationService(
      req.user,
      req.body.latitude,
      req.body.longitude
    );
    res.json({ success: true, driver });
  } catch (error) {
    next(error);
  }
};

export const getAvailableDriversController = async (req, res, next) => {
  try {
    const drivers = await getAvailableDriversService();
    res.json({ success: true, drivers });
  } catch (error) {
    next(error);
  }
};

export const updateDriverAvailabilityController = async (req, res, next) => {
  try {
    const driver = await updateDriverAvailabilityService(
      req.params.id,
      req.body.available
    );
    res.json({ success: true, driver });
  } catch (error) {
    next(error);
  }
};