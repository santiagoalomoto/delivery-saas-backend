import { prisma } from "../../config/db.js";

export const createCategoryRepository =
  async (data) => {
    return prisma.category.create({
      data
    });
  };

export const getCategoriesRepository =
  async (restaurantId) => {
    return prisma.category.findMany({
      where: {
        restaurantId
      }
    });
  };

export const deleteCategoryRepository =
  async (id) => {
    return prisma.category.delete({
      where: {
        id
      }
    });
  };