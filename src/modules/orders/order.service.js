import {
  createOrderRepository,
  getOrdersRepository,
  updateOrderStatusRepository
} from "./order.repository.js";

import { prisma } from "../../config/db.js";

const VALID_STATUSES = [
  "PENDING",
  "ACCEPTED",
  "PREPARING",
  "PICKED_UP",
  "ON_THE_WAY",
  "DELIVERED",
  "CANCELLED"
];

export const createOrderService = async (
  body,
  user
) => {
  if (
    !body.items ||
    !Array.isArray(body.items) ||
    body.items.length === 0
  ) {
    throw new Error(
      "Order must contain at least one product"
    );
  }

  const productIds =
    body.items.map(
      (item) => item.productId
    );

  const products =
    await prisma.product.findMany({
      where: {
        id: {
          in: productIds
        }
      }
    });

  if (
    products.length !==
    productIds.length
  ) {
    throw new Error(
      "One or more products do not exist"
    );
  }

  const restaurantId =
    products[0].restaurantId;

  const invalidRestaurant =
    products.some(
      (product) =>
        product.restaurantId !==
        restaurantId
    );

  if (invalidRestaurant) {
    throw new Error(
      "All products must belong to the same restaurant"
    );
  }

  let total = 0;

  const orderItems =
    body.items.map((item) => {
      const product =
        products.find(
          (p) =>
            p.id === item.productId
        );

      const subtotal =
        product.price *
        item.quantity;

      total += subtotal;

      return {
        productId: product.id,
        quantity: item.quantity,
        price: product.price
      };
    });

  return createOrderRepository({
    customerId: user.id,
    restaurantId,
    total,
    deliveryAddress:
      body.deliveryAddress,
    latitude:
      body.latitude ?? null,
    longitude:
      body.longitude ?? null,
    items: {
      create: orderItems
    }
  });
};

export const getOrdersService =
  async (user) => {
    if (user.role === "ADMIN") {
      return getOrdersRepository();
    }

    if (
      user.role === "CUSTOMER"
    ) {
      return prisma.order.findMany({
        where: {
          customerId: user.id
        },
        include: {
          items: {
            include: {
              product: true
            }
          },
          restaurant: true,
          driver: {
            include: {
              user: true
            }
          }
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
        await prisma.restaurant.findUnique(
          {
            where: {
              ownerId: user.id
            }
          }
        );

      if (!restaurant) {
        throw new Error(
          "Restaurant profile not found"
        );
      }

      return prisma.order.findMany({
        where: {
          restaurantId:
            restaurant.id
        },
        include: {
          items: {
            include: {
              product: true
            }
          },
          customer: true,
          driver: {
            include: {
              user: true
            }
          }
        },
        orderBy: {
          createdAt: "desc"
        }
      });
    }

    if (
      user.role === "DRIVER"
    ) {
      const driver =
        await prisma.driver.findUnique({
          where: {
            userId: user.id
          }
        });

      if (!driver) {
        return [];
      }

      return prisma.order.findMany({
        where: {
          OR: [
            {
              driverId: driver.id
            },
            {
              status:
                "PREPARING",
              driverId: null
            }
          ]
        },
        include: {
          customer: true,
          restaurant: true,
          items: {
            include: {
              product: true
            }
          },
          driver: {
            include: {
              user: true
            }
          }
        },
        orderBy: {
          createdAt: "desc"
        }
      });
    }

    return [];
  };

export const updateOrderStatusService =
  async (
    id,
    status,
    user
  ) => {
    if (
      !VALID_STATUSES.includes(
        status
      )
    ) {
      throw new Error(
        "Invalid order status"
      );
    }

    const order =
      await prisma.order.findUnique({
        where: { id }
      });

    if (!order) {
      throw new Error(
        "Order not found"
      );
    }

    /*
      RESTAURANT
    */

    if (
      user.role === "RESTAURANT"
    ) {
      const restaurant =
        await prisma.restaurant.findUnique(
          {
            where: {
              ownerId: user.id
            }
          }
        );

      if (
        !restaurant ||
        restaurant.id !==
          order.restaurantId
      ) {
        throw new Error(
          "Unauthorized"
        );
      }

      const allowedTransitions =
        {
          PENDING: [
            "ACCEPTED"
          ],
          ACCEPTED: [
            "PREPARING"
          ],
          PREPARING: [
            "CANCELLED"
          ]
        };

      const nextStatuses =
        allowedTransitions[
          order.status
        ] || [];

      if (
        !nextStatuses.includes(
          status
        )
      ) {
        throw new Error(
          `Cannot change status from ${order.status} to ${status}`
        );
      }

      return updateOrderStatusRepository(
        id,
        status
      );
    }

    /*
      DRIVER
    */

    if (
      user.role === "DRIVER"
    ) {
      const driver =
        await prisma.driver.findUnique({
          where: {
            userId: user.id
          }
        });

      if (!driver) {
        throw new Error(
          "Driver profile not found"
        );
      }

      if (
        !order.driverId
      ) {
        if (
          order.status !==
          "PREPARING"
        ) {
          throw new Error(
            "Order is not ready for pickup"
          );
        }

        if (
          status !==
          "PICKED_UP"
        ) {
          throw new Error(
            "First action must be PICKED_UP"
          );
        }

        return updateOrderStatusRepository(
          id,
          "PICKED_UP",
          driver.id
        );
      }

      if (
        order.driverId !==
        driver.id
      ) {
        throw new Error(
          "Unauthorized"
        );
      }

      const allowedTransitions =
        {
          PICKED_UP: [
            "ON_THE_WAY"
          ],
          ON_THE_WAY: [
            "DELIVERED"
          ]
        };

      const nextStatuses =
        allowedTransitions[
          order.status
        ] || [];

      if (
        !nextStatuses.includes(
          status
        )
      ) {
        throw new Error(
          `Cannot change status from ${order.status} to ${status}`
        );
      }

      return updateOrderStatusRepository(
        id,
        status
      );
    }

    throw new Error(
      "Unauthorized"
    );
  };