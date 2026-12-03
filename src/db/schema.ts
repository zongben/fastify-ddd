import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text().notNull().primaryKey(),
  account: text().notNull().unique(),
  password: text().notNull(),
  username: text().notNull(),
});
