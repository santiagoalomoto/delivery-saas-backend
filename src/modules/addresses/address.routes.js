import { Router } from "express";

import {
  createAddressController,
  getAddressesController,
  deleteAddressController
} from "./address.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

import { validate } from "../../middlewares/validate.middleware.js";

import {
  createAddressSchema
} from "./address.validation.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  getAddressesController
);

router.post(
  "/",
  authMiddleware,
  validate(createAddressSchema),
  createAddressController
);

router.delete(
  "/:id",
  authMiddleware,
  deleteAddressController
);

export default router;