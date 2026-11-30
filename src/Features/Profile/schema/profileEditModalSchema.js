import { z } from "zod"

export const profileEditModalSchema = z.object({
    name: z
      .string()
      .trim()
      .min(1, "Full name is required")
      .min(2, "Full name must be at least 2 characters")
      .max(50, "Full name must be less than 50 characters")
      .regex(/^[a-zA-Z\s\-']+$/, "Name can only contain letters, spaces, hyphens, and apostrophes"),

    phone_number: z
      .string()
      .trim()
      .min(1, "Phone number is required")
      .regex(
      /^(?:024|054|053|055|059|023|020|050|026|056|027|057)\d{7}$/, 
      "Enter a valid Ghanaian number"
    ),
    
    craft: z
    .string()
    .min(1, "Select your craft"),

    craft_description: z
    .string()
    // .nullable()
    // .transform((value) => value ?? "")
    .trim()
    .min(1, "Craft Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Craft Description must be less than 1000 characters"),

    location: z.object({
        full_address: z.string(),
        name: z.string().optional(),
        city: z.string().optional(),
        region: z.string().optional(),
        place_id: z.string(),
        latitude: z.number(),
        longitude: z.number(),
    })
    .nullable()
    .refine((value) => value !== null, {
        message: "Location is required"
    })
})