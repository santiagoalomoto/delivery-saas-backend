import { z } from "zod";

export const createOrderSchema =
  z.object({
    deliveryAddress: z.string().min(1),

    latitude: z.number().optional(),

    longitude: z.number().optional(),

    items: z
      .array(
        z.object({
          productId: z.string(),

          quantity: z.number().min(1)
        })
      )
      .min(1)
  });