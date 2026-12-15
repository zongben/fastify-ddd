import { pgTable } from "drizzle-orm/pg-core";

export const users = pgTable("users", (t) => ({
  id: t.varchar().primaryKey(),
  account: t.varchar().notNull().unique(),
  password: t.varchar().notNull(),
  username: t.varchar().notNull(),
}));

export const fileStorage = pgTable("file_storage", (t) => ({
  id: t.varchar().primaryKey(),
  filename: t.varchar().notNull(),
  key: t.varchar().notNull(),
  size: t.integer().notNull(),
  contentType: t.varchar().notNull(),
}));
