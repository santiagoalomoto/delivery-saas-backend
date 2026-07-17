import bcrypt from "bcryptjs";

import { prisma } from "../src/config/db.js";

async function main() {
  const password = await bcrypt.hash("123456", 10);

  await prisma.user.upsert({
    where: {
      email: "admin@delivery.com"
    },
    update: {},
    create: {
      name: "Admin",
      email: "admin@delivery.com",
      password,
      role: "ADMIN"
    }
  });

  const customer = await prisma.user.upsert({
    where: {
      email: "customer@delivery.com"
    },
    update: {},
    create: {
      name: "Customer",
      email: "customer@delivery.com",
      password,
      role: "CUSTOMER"
    }
  });

  const restaurantUser = await prisma.user.upsert({
    where: {
      email: "restaurant@delivery.com"
    },
    update: {},
    create: {
      name: "Restaurant Owner",
      email: "restaurant@delivery.com",
      password,
      role: "RESTAURANT"
    }
  });

  const driverUser = await prisma.user.upsert({
    where: {
      email: "driver@delivery.com"
    },
    update: {},
    create: {
      name: "Driver",
      email: "driver@delivery.com",
      password,
      role: "DRIVER"
    }
  });

  const restaurant = await prisma.restaurant.create({
    data: {
      ownerId: restaurantUser.id,

      name: "Pizza Express",

      description: "Best pizzas in town",

      logo:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591",

      address: "Main Street 123",

      latitude: -0.180653,

      longitude: -78.467834
    }
  });

  const category = await prisma.category.create({
    data: {
      name: "Pizzas",

      restaurantId: restaurant.id
    }
  });

  const product1 = await prisma.product.create({
    data: {
      name: "Pepperoni Pizza",

      description: "Large pepperoni pizza",

      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591",

      price: 15.99,

      restaurantId: restaurant.id,

      categoryId: category.id
    }
  });

  const product2 = await prisma.product.create({
    data: {
      name: "Hawaiian Pizza",

      description: "Pineapple special pizza",

      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591",

      price: 17.99,

      restaurantId: restaurant.id,

      categoryId: category.id
    }
  });

  const driver = await prisma.driver.create({
    data: {
      userId: driverUser.id,

      vehicle: "Motorcycle",

      available: true,

      latitude: -0.180653,

      longitude: -78.467834
    }
  });

  const address = await prisma.address.create({
    data: {
      userId: customer.id,

      label: "Home",

      address: "Customer Avenue 456",

      latitude: -0.191653,

      longitude: -78.477834
    }
  });

  const order = await prisma.order.create({
    data: {
      customerId: customer.id,

      restaurantId: restaurant.id,

      driverId: driver.id,

      total: 33.98,

      status: "ACCEPTED",

      deliveryAddress: address.address,

      latitude: address.latitude,

      longitude: address.longitude,

      items: {
        create: [
          {
            productId: product1.id,
            quantity: 1,
            price: 15.99
          },
          {
            productId: product2.id,
            quantity: 1,
            price: 17.99
          }
        ]
      }
    }
  });

  // Órdenes pendientes sin asignar - para que cualquier driver pueda aceptar
  const order2 = await prisma.order.create({
    data: {
      customerId: customer.id,

      restaurantId: restaurant.id,

      total: 15.99,

      status: "PENDING",

      deliveryAddress: address.address,

      latitude: address.latitude,

      longitude: address.longitude,

      items: {
        create: [
          {
            productId: product1.id,
            quantity: 1,
            price: 15.99
          }
        ]
      }
    }
  });

  const order3 = await prisma.order.create({
    data: {
      customerId: customer.id,

      restaurantId: restaurant.id,

      total: 17.99,

      status: "PENDING",

      deliveryAddress: address.address,

      latitude: address.latitude,

      longitude: address.longitude,

      items: {
        create: [
          {
            productId: product2.id,
            quantity: 1,
            price: 17.99
          }
        ]
      }
    }
  });

  await prisma.payment.create({
    data: {
      orderId: order.id,

      amount: 33.98,

      provider: "SIMULATED",

      status: "PAID"
    }
  });

  await prisma.review.create({
    data: {
      userId: customer.id,

      restaurantId: restaurant.id,

      rating: 5,

      comment:
        "Amazing pizza and fast delivery"
    }
  });

  await prisma.favorite.create({
    data: {
      userId: customer.id,

      restaurantId: restaurant.id
    }
  });

  await prisma.notification.create({
    data: {
      userId: customer.id,

      title: "Order Created",

      message:
        "Your order has been placed successfully"
    }
  });

  await prisma.coupon.create({
    data: {
      code: "WELCOME20",

      discount: 20,

      expiresAt: new Date("2027-01-01"),

      active: true
    }
  });

  console.log("✅ Seed completed successfully");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });