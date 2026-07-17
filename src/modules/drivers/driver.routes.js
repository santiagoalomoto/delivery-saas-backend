import { Router } from "express";
import {
  createDriverController,
  getDriversController,
  getDriverProfileController,
  updateDriverLocationController,
  getAvailableDriversController,
  updateDriverAvailabilityController
} from "./driver.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { roleMiddleware } from "../../middlewares/role.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import {
  createDriverSchema,
  updateLocationSchema
} from "./driver.validation.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  getDriversController
);

router.get(
  "/available",
  authMiddleware,
  getAvailableDriversController
);

router.get(
  "/me",
  authMiddleware,
  roleMiddleware("DRIVER"),
  getDriverProfileController
);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("DRIVER"),
  validate(createDriverSchema),
  createDriverController
);

router.patch(
  "/location",
  authMiddleware,
  roleMiddleware("DRIVER"),
  validate(updateLocationSchema),
  updateDriverLocationController
);

router.patch(
  "/:id/availability",
  authMiddleware,
  roleMiddleware("DRIVER"),
  updateDriverAvailabilityController
);

export default router;