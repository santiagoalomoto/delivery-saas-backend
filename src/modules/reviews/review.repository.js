import { prisma } from "../../config/db.js";

export const createReviewRepository =
  async (data) => {
    return prisma.review.create({
      data,
      include: {
        user: true,
        restaurant: true
      }
    });
  };

export const getReviewsRepository =
  async () => {
    return prisma.review.findMany({
      include: {
        user: true,
        restaurant: true
      }
    });
  };