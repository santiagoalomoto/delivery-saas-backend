import {
  createRestaurantService,
  getRestaurantsService,
  getRestaurantByIdService,
  getRestaurantAnalyticsService
} from "./restaurant.service.js";

export const createRestaurantController =
  async (req, res, next) => {
    try {
      const restaurant =
        await createRestaurantService(
          req.body,
          req.user
        );

      res.status(201).json({
        success: true,
        restaurant
      });
    } catch (error) {
      next(error);
    }
  };

export const getRestaurantsController =
  async (req, res, next) => {
    try {
      const restaurants =
        await getRestaurantsService();

      res.json({
        success: true,
        restaurants
      });
    } catch (error) {
      next(error);
    }
  };

export const getRestaurantByIdController =
  async (req, res, next) => {
    try {
      const restaurant =
        await getRestaurantByIdService(
          req.params.id
        );

      res.json({
        success: true,
        restaurant
      });
    } catch (error) {
      next(error);
    }
  };

export const getRestaurantAnalyticsController =
  async (req, res, next) => {
    try {
      const analytics =
        await getRestaurantAnalyticsService(
          req.user
        );

      res.json({
        success: true,
        ...analytics
      });
    } catch (error) {
      next(error);
    }
  };