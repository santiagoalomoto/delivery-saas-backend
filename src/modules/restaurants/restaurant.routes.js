import { Router } from "express";

import {
  createRestaurantController,
  getRestaurantsController,
  getRestaurantByIdController,
  getRestaurantAnalyticsController
} from "./restaurant.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

import { roleMiddleware } from "../../middlewares/role.middleware.js";

import { validate } from "../../middlewares/validate.middleware.js";

import {
  createRestaurantSchema
} from "./restaurant.validation.js";

const router = Router();

router.get(
  "/analytics",
  authMiddleware,
  roleMiddleware("RESTAURANT"),
  getRestaurantAnalyticsController
);

router.get(
  "/",
  getRestaurantsController
);

router.get(
  "/:id",
  getRestaurantByIdController
);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("RESTAURANT"),
  validate(createRestaurantSchema),
  createRestaurantController
);

export default router;