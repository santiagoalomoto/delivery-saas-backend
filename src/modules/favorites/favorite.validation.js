import { z } from "zod";

export const createFavoriteSchema =
  z.object({
    restaurantId: z.string()
  });