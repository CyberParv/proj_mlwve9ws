import { z } from "zod";

export const contactSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.string().email().max(255),
  company: z.string().max(255).optional(),
  teamSize: z.string().max(50).optional(),
  subject: z.string().min(1).max(200),
  message: z.string().min(1).max(5000),
});

export const newsletterSchema = z.object({
  email: z.string().email().max(255),
});

export const signupSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.string().email().max(255),
  password: z.string().min(8).max(255),
  terms: z.boolean().refine((value) => value === true, {
    message: "Terms must be accepted",
  }),
});

export const loginSchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(1).max(255),
});

export const socialAuthSchema = z.object({
  provider: z.enum(["github", "google"]),
  oauthToken: z.string().min(1),
  email: z.string().email().max(255).optional(),
  name: z.string().min(1).max(200).optional(),
});

export type ContactPayload = z.infer<typeof contactSchema>;
export type NewsletterPayload = z.infer<typeof newsletterSchema>;
export type SignupPayload = z.infer<typeof signupSchema>;
export type LoginPayload = z.infer<typeof loginSchema>;
export type SocialAuthPayload = z.infer<typeof socialAuthSchema>;
