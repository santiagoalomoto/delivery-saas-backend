import {
  createCategoryService,
  getCategoriesService,
  deleteCategoryService
} from "./category.service.js";

export const createCategoryController =
  async (req, res, next) => {
    try {
      const category =
        await createCategoryService(
          req.body,
          req.user
        );

      res.status(201).json({
        success: true,
        category
      });
    } catch (error) {
      next(error);
    }
  };

export const getCategoriesController =
  async (req, res, next) => {
    try {
      const categories =
        await getCategoriesService(
          req.user
        );

      res.json({
        success: true,
        categories
      });
    } catch (error) {
      next(error);
    }
  };

export const deleteCategoryController =
  async (req, res, next) => {
    try {
      await deleteCategoryService(
        req.params.id,
        req.user
      );

      res.json({
        success: true,
        message:
          "Category deleted successfully"
      });
    } catch (error) {
      next(error);
    }
  };