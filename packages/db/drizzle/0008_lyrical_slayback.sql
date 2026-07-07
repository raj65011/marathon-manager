CREATE TABLE "applications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"event_id" uuid NOT NULL,
	"person_id" uuid NOT NULL,
	"status" varchar(30) DEFAULT 'PENDING' NOT NULL,
	"remarks" text,
	"applied_at" timestamp DEFAULT now() NOT NULL,
	"reviewed_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "singer_profiles" ADD COLUMN "preferred_language" varchar(50);--> statement-breakpoint
ALTER TABLE "singer_profiles" ADD COLUMN "preferred_genre" varchar(50);--> statement-breakpoint
ALTER TABLE "applications" ADD CONSTRAINT "applications_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "applications" ADD CONSTRAINT "applications_person_id_persons_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."persons"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "singer_profiles" DROP COLUMN "audition_required";--> statement-breakpoint
ALTER TABLE "singer_profiles" DROP COLUMN "audition_status";--> statement-breakpoint
ALTER TABLE "singer_profiles" DROP COLUMN "audition_video_url";--> statement-breakpoint
ALTER TABLE "singer_profiles" DROP COLUMN "approved_by";--> statement-breakpoint
ALTER TABLE "singer_profiles" DROP COLUMN "approved_at";