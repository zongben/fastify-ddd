import { pgTable } from "drizzle-orm/pg-core";

export const users = pgTable("users", (t) => ({
  id: t.varchar().primaryKey(),
  account: t.varchar().notNull().unique(),
  password: t.varchar().notNull(),
  username: t.varchar().notNull(),
}));
