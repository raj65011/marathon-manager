CREATE TABLE "persons" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"person_number" varchar(20) NOT NULL,
	"full_name" varchar(150) NOT NULL,
	"mobile" varchar(15) NOT NULL,
	"email" varchar(150) NOT NULL,
	"gender" varchar(20),
	"date_of_birth" date,
	"city" varchar(100),
	"state" varchar(100),
	"country" varchar(100) DEFAULT 'India' NOT NULL,
	"mobile_verified" boolean DEFAULT false NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"status" varchar(20) DEFAULT 'ACTIVE' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "persons_person_number_unique" UNIQUE("person_number")
);
