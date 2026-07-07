import { z } from "zod";

export const applySchema = z.object({
  eventId: z.string().uuid(),

  fullName: z.string().trim().min(3).max(150),

  email: z.string().email(),

  mobile: z.string().regex(/^[6-9]\d{9}$/),

  gender: z.string().optional(),

  dateOfBirth: z.string().optional(),

  city: z.string().optional(),

  state: z.string().optional(),

  singerType: z.enum([
    "PASSIONATE",
    "PROFESSIONAL",
  ]),

  yearsExperience: z.number().int().min(0),
});

export type ApplyInput = z.infer<typeof applySchema>;