import { primaryKey, snakeCase } from "drizzle-orm/pg-core";

const table = snakeCase.schema("public").table;

export const users = table("users", (t) => ({
  id: t.varchar().primaryKey(),
  account: t.varchar().notNull().unique(),
  password: t.varchar().notNull(),
  username: t.varchar().notNull(),
  createdAt: t.timestamp({ withTimezone: true }).notNull(),
  updatedAt: t.timestamp({ withTimezone: true }).notNull(),
}));

export const fileStorage = table("file_storage", (t) => ({
  id: t.varchar().primaryKey(),
  filename: t.varchar().notNull(),
  key: t.varchar().notNull(),
  size: t.integer().notNull(),
  contentType: t.varchar().notNull(),
  isCommitted: t.boolean().notNull(),
  isDeleted: t.boolean().notNull(),
  createdAt: t.timestamp({ withTimezone: true }).notNull(),
  updatedAt: t.timestamp({ withTimezone: true }).notNull(),
}));

export const editors = table("editors", (t) => ({
  id: t.varchar().primaryKey(),
  content: t.text(),
}));

export const editorFiles = table(
  "editor_files",
  (t) => ({
    editorId: t.varchar().notNull(),
    fileId: t.varchar().notNull(),
  }),
  (t) => [
    primaryKey({
      columns: [t.editorId, t.fileId],
    }),
  ],
);
