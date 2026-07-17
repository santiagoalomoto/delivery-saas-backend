import {
  createFavoriteRepository,
  getFavoritesRepository
} from "./favorite.repository.js";

export const createFavoriteService =
  async (body, user) => {
    return createFavoriteRepository({
      userId: user.id,
      restaurantId:
        body.restaurantId
    });
  };

export const getFavoritesService =
  async (user) => {
    return getFavoritesRepository(
      user.id
    );
  };