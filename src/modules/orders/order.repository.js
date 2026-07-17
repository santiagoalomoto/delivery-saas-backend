import { prisma } from "../../config/db.js";

export const createOrderRepository =
  async (data) => {
    return prisma.order.create({
      data,
      include: {
        items: true,
        customer: true,
        restaurant: true
      }
    });
  };

export const getOrdersRepository =
  async () => {
    return prisma.order.findMany({
      include: {
        items: {
          include: {
            product: true
          }
        },
        customer: true,
        restaurant: true,
        driver: true
      }
    });
  };

export const getOrderByIdRepository =
  async (id) => {
    return prisma.order.findUnique({
      where: {
        id
      }
    });
  };

export const updateOrderStatusRepository =
  async (
    id,
    status,
    driverId = null
  ) => {
    const data = {
      status
    };

    if (
      driverId
    ) {
      data.driverId =
        driverId;
    }

    return prisma.order.update({
      where: {
        id
      },
      data,
      include: {
        customer: true,
        restaurant: true,
        driver: true
      }
    });
  };