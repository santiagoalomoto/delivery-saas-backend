import {
  createRestaurantRepository,
  getRestaurantsRepository,
  getRestaurantByIdRepository,
  getRestaurantAnalyticsRepository
} from "./restaurant.repository.js";

import { prisma } from "../../config/db.js";

export const createRestaurantService = async (
  body,
  user
) => {
  return createRestaurantRepository({
    ownerId: user.id,
    name: body.name,
    description: body.description,
    address: body.address,
    latitude: body.latitude,
    longitude: body.longitude
  });
};

export const getRestaurantsService = async () => {
  return getRestaurantsRepository();
};

export const getRestaurantByIdService = async (
  id
) => {
  return getRestaurantByIdRepository(id);
};

export const getRestaurantAnalyticsService =
  async (user) => {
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

    const orders =
      await getRestaurantAnalyticsRepository(
        restaurant.id
      );

    const totalRevenue =
      orders.reduce(
        (sum, order) =>
          sum + order.total,
        0
      );

    const monthlyMap = {};

    orders.forEach((order) => {
      const month =
        order.createdAt.toLocaleString(
          "en-US",
          {
            month: "short"
          }
        );

      monthlyMap[month] =
        (monthlyMap[month] || 0) +
        order.total;
    });

    const monthlyRevenue =
      Object.entries(monthlyMap).map(
        ([month, revenue]) => ({
          month,
          revenue
        })
      );

    return {
      totalOrders:
        orders.length,
      totalRevenue,
      monthlyRevenue
    };
  };