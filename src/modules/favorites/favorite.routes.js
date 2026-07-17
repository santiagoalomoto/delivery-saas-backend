import { Router } from "express";

import {
  createFavoriteController,
  getFavoritesController
} from "./favorite.controller.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

import { validate } from "../../middlewares/validate.middleware.js";

import {
  createFavoriteSchema
} from "./favorite.validation.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  getFavoritesController
);

router.post(
  "/",
  authMiddleware,
  validate(createFavoriteSchema),
  createFavoriteController
);

export default router;