import {
  createReviewService,
  getReviewsService
} from "./review.service.js";

export const createReviewController =
  async (req, res, next) => {
    try {
      const review =
        await createReviewService(
          req.body,
          req.user
        );

      res.status(201).json({
        success: true,
        review
      });
    } catch (error) {
      next(error);
    }
  };

export const getReviewsController =
  async (req, res, next) => {
    try {
      const reviews =
        await getReviewsService();

      res.json({
        success: true,
        reviews
      });
    } catch (error) {
      next(error);
    }
  };