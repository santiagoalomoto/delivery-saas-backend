import { prisma } from "../../config/db.js";

export const getDashboardStatsRepository =
  async () => {
    const users =
      await prisma.user.count();

    const restaurants =
      await prisma.restaurant.count();

    const orders =
      await prisma.order.count();

    const products =
      await prisma.product.count();

    return {
      users,
      restaurants,
      orders,
      products
    };
  };

export const getAllUsersRepository =
  async () => {
    return prisma.user.findMany({
      include: {
        restaurant: true,
        driver: true
      }
    });
  };