import { CreateParticipantInput } from "./participant.schema.js";

export async function createParticipant(
  data: CreateParticipantInput,
) {
  console.log("Creating participant...");

  return {
    message: "Participant received successfully",
    data,
  };
}