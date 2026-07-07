import {
  db,
  persons,
  singerProfiles,
  applications,
} from "@pnbm/db";

import type { CreateApplicationDto } from "../types/application.js";

export class ApplicationRepository {

  async createApplicant(data: CreateApplicationDto) {

    console.log("Repository reached");

    try {

      return await db.transaction(async (tx) => {

        // -------------------------------------------------
        // Step 1 - Create Person
        // -------------------------------------------------

        const [person] = await tx
          .insert(persons)
          .values({
            participantNumber: `TEMP-${Date.now()}`,
            fullName: data.fullName,
            email: data.email,
            mobile: data.mobile,
            gender: data.gender,
            dateOfBirth: data.dateOfBirth,
            city: data.city,
            state: data.state,
          })
          .returning();

        // -------------------------------------------------
        // Step 2 - Create Singer Profile
        // -------------------------------------------------

        await tx
          .insert(singerProfiles)
          .values({
            personId: person.id,
            singerType: data.singerType,
            yearsExperience: data.yearsExperience,
          });

        // -------------------------------------------------
        // Step 3 - Create Application
        // -------------------------------------------------

        const [application] = await tx
          .insert(applications)
          .values({
            eventId: data.eventId,
            personId: person.id,
          })
          .returning();

        return application;

      });

} catch (error: any) {

  console.log("=================================");
  console.log("FULL DATABASE ERROR");
  console.log("=================================");

  console.log(error);

  console.log("MESSAGE:");
  console.log(error?.message);

  console.log("CAUSE:");
  console.log(error?.cause);

  console.log("DETAIL:");
  console.log(error?.cause?.detail);

  console.log("TABLE:");
  console.log(error?.cause?.table);

  console.log("COLUMN:");
  console.log(error?.cause?.column);

  console.log("CONSTRAINT:");
  console.log(error?.cause?.constraint);

  console.log("CODE:");
  console.log(error?.cause?.code);

  throw error;
}

  }

}