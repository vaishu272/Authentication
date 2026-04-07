import { z } from "zod";

// Signup validation schema
export const signupSchema = z
  .object({
    username: z
      .string({ required_error: "Username is required" })
      .trim()
      .min(3, { message: "Username must be at least 3 characters" })
      .max(30, { message: "Username must not exceed 30 characters" }),

    email: z
      .string({ required_error: "Email is required" })
      .trim()
      .email({
        message: "Please enter a valid email address as example@gmail.com",
      })
      .refine((val) => !val.endsWith(".com.com"), {
        message: "Invalid domain structure (.com.com is not allowed)",
      }),

    phone: z
      .string({ required_error: "Phone is required" })
      .trim()
      .length(10, { message: "Phone must be a valid 10-digit Indian number" })
      .regex(/^[6-9]\d{9}$/, {
        message: "Phone must be a valid 10-digit Indian number",
      }),

    password: z
      .string({ required_error: "Password is required" })
      .min(6, { message: "Password must be at least 6 characters" })
      .max(100, { message: "Password must not exceed 100 characters" })
      .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])/, {
        message:
          "Password must contain uppercase, lowercase, number and special character",
      }),
  })
  .strict();

// Login validation schema
export const loginSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email({ message: "Invalid email" })
    .refine((val) => !val.endsWith(".com.com"), {
      message: "Invalid domain structure (.com.com is not allowed)",
    }),

  password: z
    .string({ required_error: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters" }),
});
