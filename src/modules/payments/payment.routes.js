import { Router } from "express";

import {
  createPaymentController,
  getPaymentsController
} from "./payment.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

import { validate } from "../../middlewares/validate.middleware.js";

import { createPaymentSchema } from "./payment.validation.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  getPaymentsController
);

router.post(
  "/",
  authMiddleware,
  validate(createPaymentSchema),
  createPaymentController
);

export default router;