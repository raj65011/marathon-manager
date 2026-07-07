import { Request, Response } from "express";

import { createParticipantSchema } from "./participant.schema.js";
import { createParticipant } from "./participant.service.js";

export async function createParticipantController(
  req: Request,
  res: Response,
) {
  const input = createParticipantSchema.parse(req.body);

  const participant = await createParticipant(input);

  return res.status(201).json(participant);
}