import { pgTable } from "drizzle-orm/pg-core";

export const users = pgTable("users", (t) => ({
  id: t.varchar().primaryKey(),
  account: t.varchar().notNull().unique(),
  password: t.varchar().notNull(),
  username: t.varchar().notNull(),
  createdAt: t.timestamp({ withTimezone: true }).notNull(),
  updatedAt: t.timestamp({ withTimezone: true }).notNull(),
}));

export const fileStorage = pgTable("file_storage", (t) => ({
  id: t.varchar().primaryKey(),
  filename: t.varchar().notNull(),
  key: t.varchar().notNull(),
  size: t.integer().notNull(),
  contentType: t.varchar().notNull(),
  createdAt: t.timestamp({ withTimezone: true }).notNull(),
  updatedAt: t.timestamp({ withTimezone: true }).notNull(),
}));
