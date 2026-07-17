import { prisma } from "../../config/db.js";

export const createFavoriteRepository =
  async (data) => {
    return prisma.favorite.create({
      data
    });
  };

export const getFavoritesRepository =
  async (userId) => {
    return prisma.favorite.findMany({
      where: {
        userId
      },
      include: {
        restaurant: true
      }
    });
  };