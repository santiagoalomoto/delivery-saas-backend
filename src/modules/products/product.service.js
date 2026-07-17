import {
  createProductRepository,
  getProductsRepository,
  deleteProductRepository
} from "./product.repository.js";

import { prisma } from "../../config/db.js";

export const createProductService =
  async (body, user) => {
    const restaurant =
      await prisma.restaurant.findUnique({
        where: {
          ownerId: user.id
        }
      });

    if (!restaurant) {
      throw new Error(
        "Restaurant profile not found. Create your restaurant first."
      );
    }

    const category =
      await prisma.category.findUnique({
        where: {
          id: body.categoryId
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
        "Category does not belong to your restaurant"
      );
    }

    return createProductRepository({
      name: body.name,
      description:
        body.description,
      image: body.image,
      price: body.price,
      categoryId:
        body.categoryId,
      restaurantId:
        restaurant.id
    });
  };

/*
  CLIENTES VEN TODOS LOS PRODUCTOS
*/
export const getProductsService =
  async (user) => {

    if (
      !user ||
      user.role === "CUSTOMER" ||
      user.role === "DRIVER" ||
      user.role === "ADMIN"
    ) {
      return prisma.product.findMany({
        include: {
          category: true,
          restaurant: true
        },
        orderBy: {
          createdAt: "desc"
        }
      });
    }

    if (
      user.role === "RESTAURANT"
    ) {
      const restaurant =
        await prisma.restaurant.findUnique({
          where: {
            ownerId: user.id
          }
        });

      if (!restaurant) {
        return [];
      }

      return getProductsRepository(
        restaurant.id
      );
    }

    return [];
  };

export const getRestaurantProductsService =
  async (user) => {
    if (!user || user.role !== "RESTAURANT") {
      return [];
    }

    const restaurant =
      await prisma.restaurant.findUnique({
        where: {
          ownerId: user.id
        }
      });

    if (!restaurant) {
      return [];
    }

    return getProductsRepository(
      restaurant.id
    );
  };

export const deleteProductService =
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

    const product =
      await prisma.product.findUnique({
        where: {
          id
        }
      });

    if (!product) {
      throw new Error(
        "Product not found"
      );
    }

    if (
      product.restaurantId !==
      restaurant.id
    ) {
      throw new Error(
        "Unauthorized"
      );
    }

    return deleteProductRepository(
      id
    );
  };