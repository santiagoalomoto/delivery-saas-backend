import {
  createReviewRepository,
  getReviewsRepository
} from "./review.repository.js";

export const createReviewService =
  async (body, user) => {
    return createReviewRepository({
      userId: user.id,
      restaurantId:
        body.restaurantId,
      rating: body.rating,
      comment: body.comment
    });
  };

export const getReviewsService =
  async () => {
    return getReviewsRepository();
  };