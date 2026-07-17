import { Router } from "express";

import {
  createOrderController,
  getOrdersController,
  updateOrderStatusController
} from "./order.controller.js";

import { validate } from "../../middlewares/validate.middleware.js";

import { createOrderSchema } from "./order.validation.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  getOrdersController
);

router.post(
  "/",
  authMiddleware,
  validate(createOrderSchema),
  createOrderController
);

router.patch(
  "/:id/status",
  authMiddleware,
  updateOrderStatusController
);

export default router;