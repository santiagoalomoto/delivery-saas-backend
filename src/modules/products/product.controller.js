import {
  createProductService,
  getProductsService,
  getRestaurantProductsService,
  deleteProductService
} from "./product.service.js";

export const createProductController =
  async (req, res, next) => {
    try {
      const product =
        await createProductService(
          req.body,
          req.user
        );

      res.status(201).json({
        success: true,
        product
      });
    } catch (error) {
      next(error);
    }
  };

export const getProductsController =
  async (req, res, next) => {
    try {
      const products =
        await getProductsService();

      res.json({
        success: true,
        products
      });
    } catch (error) {
      next(error);
    }
  };

export const getRestaurantProductsController =
  async (req, res, next) => {
    try {
      const products =
        await getRestaurantProductsService(
          req.user
        );

      res.json({
        success: true,
        products
      });
    } catch (error) {
      next(error);
    }
  };

export const deleteProductController =
  async (req, res, next) => {
    try {
      await deleteProductService(
        req.params.id,
        req.user
      );

      res.json({
        success: true,
        message:
          "Product deleted successfully"
      });
    } catch (error) {
      next(error);
    }
  };