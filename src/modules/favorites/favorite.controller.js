import {
  createFavoriteService,
  getFavoritesService
} from "./favorite.service.js";

export const createFavoriteController =
  async (req, res, next) => {
    try {
      const favorite =
        await createFavoriteService(
          req.body,
          req.user
        );

      res.status(201).json({
        success: true,
        favorite
      });
    } catch (error) {
      next(error);
    }
  };

export const getFavoritesController =
  async (req, res, next) => {
    try {
      const favorites =
        await getFavoritesService(
          req.user
        );

      res.json({
        success: true,
        favorites
      });
    } catch (error) {
      next(error);
    }
  };