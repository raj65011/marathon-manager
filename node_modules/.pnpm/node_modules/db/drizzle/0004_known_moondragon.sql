ALTER TABLE "zones" DROP CONSTRAINT "zones_session_id_sessions_id_fk";
--> statement-breakpoint
ALTER TABLE "zones" ADD COLUMN "event_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "zones" ADD COLUMN "code" varchar(30) NOT NULL;--> statement-breakpoint
ALTER TABLE "zones" ADD COLUMN "type" varchar(50) NOT NULL;--> statement-breakpoint
ALTER TABLE "zones" ADD COLUMN "active" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "zones" ADD CONSTRAINT "zones_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "zones" DROP COLUMN "session_id";--> statement-breakpoint
ALTER TABLE "zones" DROP COLUMN "description";--> statement-breakpoint
ALTER TABLE "zones" DROP COLUMN "status";--> statement-breakpoint
ALTER TABLE "zones" DROP COLUMN "updated_at";--> statement-breakpoint
DROP TYPE "public"."zone_status";