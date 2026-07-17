import { prisma } from "../../config/db.js";

export const createPaymentRepository =
  async (data) => {
    return prisma.payment.create({
      data,
      include: {
        order: true
      }
    });
  };

export const getPaymentsRepository =
  async () => {
    return prisma.payment.findMany({
      include: {
        order: true
      }
    });
  };