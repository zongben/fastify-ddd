CREATE TABLE "users" (
	"id" varchar PRIMARY KEY,
	"account" varchar NOT NULL UNIQUE,
	"password" varchar NOT NULL,
	"username" varchar NOT NULL
);
