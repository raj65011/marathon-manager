CREATE TABLE "singer_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"person_id" uuid NOT NULL,
	"singer_type" varchar(20) NOT NULL,
	"years_experience" integer DEFAULT 0 NOT NULL,
	"audition_required" boolean DEFAULT true NOT NULL,
	"audition_status" varchar(20) DEFAULT 'PENDING' NOT NULL,
	"audition_video_url" varchar(500),
	"approved_by" uuid,
	"approved_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "singer_profiles" ADD CONSTRAINT "singer_profiles_person_id_persons_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."persons"("id") ON DELETE cascade ON UPDATE no action;