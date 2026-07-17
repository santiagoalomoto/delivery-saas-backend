import { z } from "zod";

export const createDriverSchema =
  z.object({
    vehicle: z.string()
  });

export const updateLocationSchema =
  z.object({
    latitude: z.number(),

    longitude: z.number()
  });