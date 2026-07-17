import { Router } from "express";

import {
  createCategoryController,
  getCategoriesController,
  deleteCategoryController
} from "./category.controller.js";

import { validate } from "../../middlewares/validate.middleware.js";

import { createCategorySchema } from "./category.validation.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

import { roleMiddleware } from "../../middlewares/role.middleware.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  roleMiddleware("RESTAURANT"),
  getCategoriesController
);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("RESTAURANT"),
  validate(createCategorySchema),
  createCategoryController
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("RESTAURANT"),
  deleteCategoryController
);

export default router;