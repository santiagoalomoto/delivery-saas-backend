import {
  createCategoryRepository,
  getCategoriesRepository,
  deleteCategoryRepository
} from "./category.repository.js";

import { prisma } from "../../config/db.js";

export const createCategoryService = async (
  body,
  user
) => {
  const restaurant =
    await prisma.restaurant.findUnique({
      where: {
        ownerId: user.id
      }
    });

  if (!restaurant) {
    throw new Error(
      "You must create a restaurant profile first. Create it via POST /api/restaurants or include restaurant data at signup."
    );
  }

  return createCategoryRepository({
    name: body.name,
    restaurantId: restaurant.id
  });
};

export const getCategoriesService =
  async (user) => {
    const restaurant =
      await prisma.restaurant.findUnique({
        where: {
          ownerId: user.id
        }
      });

    if (!restaurant) {
      return [];
    }

    return getCategoriesRepository(
      restaurant.id
    );
  };

export const deleteCategoryService =
  async (id, user) => {
    const restaurant =
      await prisma.restaurant.findUnique({
        where: {
          ownerId: user.id
        }
      });

    if (!restaurant) {
      throw new Error(
        "Restaurant profile not found"
      );
    }

    const category =
      await prisma.category.findUnique({
        where: {
          id
        },
        include: {
          products: true
        }
      });

    if (!category) {
      throw new Error(
        "Category not found"
      );
    }

    if (
      category.restaurantId !==
      restaurant.id
    ) {
      throw new Error(
        "Unauthorized"
      );
    }

    if (
      category.products.length > 0
    ) {
      throw new Error(
        "Cannot delete a category with products"
      );
    }

    return deleteCategoryRepository(id);
  };