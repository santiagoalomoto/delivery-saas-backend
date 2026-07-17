import { prisma } from "../../config/db.js";

export const createProductRepository =
  async (data) => {
    return prisma.product.create({
      data
    });
  };

export const getProductsRepository =
  async (restaurantId) => {
    return prisma.product.findMany({
      where: {
        restaurantId
      },
      include: {
        category: true,
        restaurant: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });
  };

export const getAllProductsRepository =
  async () => {
    return prisma.product.findMany({
      include: {
        category: true,
        restaurant: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });
  };

export const deleteProductRepository =
  async (id) => {
    return prisma.product.delete({
      where: {
        id
      }
    });
  };