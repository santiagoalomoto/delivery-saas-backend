import { Router } from "express";

import {
  createReviewController,
  getReviewsController
} from "./review.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

import { validate } from "../../middlewares/validate.middleware.js";

import {
  createReviewSchema
} from "./review.validation.js";

const router = Router();

router.get("/", getReviewsController);

router.post(
  "/",
  authMiddleware,
  validate(createReviewSchema),
  createReviewController
);

export default router;