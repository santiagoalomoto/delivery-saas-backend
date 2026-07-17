import { z } from "zod";

export const createRestaurantSchema =
  z.object({
    name: z.string().min(2),

    description: z.string(),

    address: z.string(),

    latitude: z.number(),

    longitude: z.number()
  });