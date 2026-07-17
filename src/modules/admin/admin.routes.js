import { Router } from "express";

import {
  getDashboardStatsController,
  getAllUsersController
} from "./admin.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

import { roleMiddleware } from "../../middlewares/role.middleware.js";

const router = Router();

router.get(
  "/stats",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getDashboardStatsController
);

router.get(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAllUsersController
);

export default router;