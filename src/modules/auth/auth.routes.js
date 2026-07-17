import { Router } from "express";

import {
  registerController,
  loginController,
  profileController
} from "./auth.controller.js";

import {
  registerSchema,
  loginSchema
} from "./auth.validation.js";

import { validate } from "../../middlewares/validate.middleware.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post(
  "/register",
  validate(registerSchema),
  registerController
);

router.post(
  "/login",
  validate(loginSchema),
  loginController
);

router.get(
  "/profile",
  authMiddleware,
  profileController
);

export default router;