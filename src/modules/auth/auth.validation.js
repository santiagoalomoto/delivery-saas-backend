import { z } from "zod";

const restaurantSchema = z.object({
  name: z.string().min(3),
  description: z.string().optional(),
  address: z.string().min(3),
  latitude: z.number(),
  longitude: z.number(),
  logo: z.string().optional(),
  banner: z.string().optional()
});

export const registerSchema = z
  .object({
    name: z.string().min(3),

    email: z.string().email(),

    password: z.string().min(6),

    role: z.enum([
      "CUSTOMER",
      "RESTAURANT",
      "DRIVER",
      "ADMIN"
    ]),

    restaurant: restaurantSchema.optional()
  })
  .refine(
    (data) => data.role !== "RESTAURANT" || data.restaurant,
    {
      message:
        "Restaurant profile data is required when role is RESTAURANT",
      path: ["restaurant"]
    }
  );

export const loginSchema = z.object({
  email: z.string().email(),

  password: z.string().min(6)
});