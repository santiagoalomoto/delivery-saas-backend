import { Router } from "express";

import {
  createNotificationController,
  getNotificationsController,
  markNotificationReadController
} from "./notification.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

import { validate } from "../../middlewares/validate.middleware.js";

import {
  createNotificationSchema
} from "./notification.validation.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  getNotificationsController
);

router.post(
  "/",
  authMiddleware,
  validate(createNotificationSchema),
  createNotificationController
);

router.patch(
  "/:id/read",
  authMiddleware,
  markNotificationReadController
);

export default router;