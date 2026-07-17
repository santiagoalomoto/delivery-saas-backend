import { z } from "zod";

export const createAddressSchema = z.object({
  label: z.string({
    required_error: "Label is required",
  }).min(1, "Label cannot be empty"),

  address: z.string({
    required_error: "Address string is required",
  }).min(3, "Address is too short"),

  // z.coerce.number() convierte automáticamente un string "12.34" a número 12.34
  latitude: z.coerce.number({
    required_error: "Latitude is required",
    invalid_type_error: "Latitude must be a valid number",
  }),

  longitude: z.coerce.number({
    required_error: "Longitude is required",
    invalid_type_error: "Longitude must be a valid number",
  }),
});