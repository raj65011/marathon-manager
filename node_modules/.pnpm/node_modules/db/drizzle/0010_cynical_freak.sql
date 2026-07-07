ALTER TABLE "persons" DROP CONSTRAINT "persons_person_number_unique";--> statement-breakpoint
ALTER TABLE "persons" ADD COLUMN "participant_number" varchar(20) NOT NULL;--> statement-breakpoint
ALTER TABLE "persons" DROP COLUMN "person_number";--> statement-breakpoint
ALTER TABLE "persons" ADD CONSTRAINT "persons_participant_number_unique" UNIQUE("participant_number");