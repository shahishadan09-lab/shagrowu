import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.string().trim().email("Enter a valid email address."),
  message: z.string().trim().min(20, "Tell us a bit more — at least 20 characters.").max(2000),
  sourcePage: z.string().max(200).optional(),
  // Honeypot: real users never fill this (it's visually hidden). Any value
  // here means a bot filled every field on the form.
  company: z.string().max(0, "").optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
