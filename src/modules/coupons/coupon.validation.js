import { z } from "zod";

export const createCouponSchema =
  z.object({
    code: z
      .string()
      .min(3)
      .max(20),

    discount: z
      .number()
      .min(1)
      .max(100),

    expiresAt: z.string()
  });