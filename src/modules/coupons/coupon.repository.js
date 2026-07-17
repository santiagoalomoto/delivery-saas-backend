import { prisma } from "../../config/db.js";

export const createCouponRepository =
  async (data) => {
    return prisma.coupon.create({
      data
    });
  };

export const getCouponsRepository =
  async () => {
    return prisma.coupon.findMany();
  };

export const validateCouponRepository =
  async (code) => {
    return prisma.coupon.findUnique({
      where: {
        code
      }
    });
  };