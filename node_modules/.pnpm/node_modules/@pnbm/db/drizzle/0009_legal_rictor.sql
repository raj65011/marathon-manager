CREATE TABLE "auditions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"application_id" uuid NOT NULL,
	"video_url" varchar(500),
	"score" integer,
	"decision" varchar(20) DEFAULT 'PENDING' NOT NULL,
	"comments" text,
	"reviewed_by" uuid,
	"reviewed_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
DROP TABLE "participants" CASCADE;--> statement-breakpoint
ALTER TABLE "auditions" ADD CONSTRAINT "auditions_application_id_applications_id_fk" FOREIGN KEY ("application_id") REFERENCES "public"."applications"("id") ON DELETE cascade ON UPDATE no action;