import { z } from "zod";

export const createParticipantSchema = z.object({
  fullName: z.string().trim().min(3).max(100),

  email: z.string().email(),

  mobile: z.string().regex(/^[6-9]\d{9}$/),
});
export type CreateParticipantInput =
  z.infer<typeof createParticipantSchema>;