import { Router } from "express";

import {
  createCouponController,
  getCouponsController,
  validateCouponController
} from "./coupon.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

import { roleMiddleware } from "../../middlewares/role.middleware.js";

import { validate } from "../../middlewares/validate.middleware.js";

import {
  createCouponSchema
} from "./coupon.validation.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  getCouponsController
);

router.get(
  "/validate/:code",
  authMiddleware,
  validateCouponController
);


router.post(
  "/",
  authMiddleware,
  roleMiddleware(
    "ADMIN",
    "RESTAURANT"
  ),
  validate(createCouponSchema),
  createCouponController
);

export default router;