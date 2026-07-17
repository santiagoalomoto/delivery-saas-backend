import { prisma } from "../../config/db.js";

export const createRestaurantRepository = async (
  data
) => {
  return prisma.restaurant.create({
    data
  });
};

export const getRestaurantsRepository = async () => {
  return prisma.restaurant.findMany({
    include: {
      products: true,
      categories: true
    }
  });
};

export const getRestaurantByIdRepository = async (
  id
) => {
  return prisma.restaurant.findUnique({
    where: {
      id
    },
    include: {
      products: true,
      categories: true
    }
  });
};

export const getRestaurantAnalyticsRepository =
  async (restaurantId) => {
    return prisma.order.findMany({
      where: {
        restaurantId,
        status: "DELIVERED"
      }
    });
  };