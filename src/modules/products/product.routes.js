import { Router } from "express";

import {
  createProductController,
  getProductsController,
  deleteProductController
} from "./product.controller.js";

import { validate } from "../../middlewares/validate.middleware.js";

import { createProductSchema } from "./product.validation.js";

import { authMiddleware } from "../../middlewares/auth.middleware.js";

import { roleMiddleware } from "../../middlewares/role.middleware.js";

const router = Router();

/*
  PUBLICO
  Cualquier visitante puede ver productos
*/
router.get(
  "/",
  getProductsController
);

/*
  SOLO RESTAURANTE
*/
router.post(
  "/",
  authMiddleware,
  roleMiddleware("RESTAURANT"),
  validate(createProductSchema),
  createProductController
);

/*
  SOLO RESTAURANTE
*/
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("RESTAURANT"),
  deleteProductController
);

export default router;