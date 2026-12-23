import z from "zod";

export const registerUserSchema = z.object({
  name: z
    .string()
    .min(3, "name must contain atleast 3 characters")
    .max(50, "name must not exceed 50 characters")
    .trim()
    .toLowerCase(),
  email: z.string().email("invalid email address").trim().toLowerCase(),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{7,14}$/, "Please provide a valid phone number"),
  password: z
    .string()
    .min(6, "password must contain atleast 6 characters")
    .max(8, "password must not exceed 8 characters")
    .trim(),
});

export const loginUserSchema = z.object({
  email: z.string().email("invalid email address").trim().toLowerCase(),
  password: z
    .string()
    .min(6, "password must contain atleast 6 characters")
    .max(8, "password must not exceed 8 characters")
    .trim(),
});

export type RegisterUserInput = z.infer<typeof registerUserSchema>;

export type LoginUserInput = z.infer<typeof loginUserSchema>;
