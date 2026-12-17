import { primaryKey, snakeCase, timestamp } from "drizzle-orm/pg-core";

const table = snakeCase.schema("public").table;
const date = timestamp({ withTimezone: true });

export const users = table("users", (t) => ({
  id: t.varchar().primaryKey(),
  account: t.varchar().notNull().unique(),
  password: t.varchar().notNull(),
  username: t.varchar().notNull(),
  createdAt: date.notNull(),
  updatedAt: date.notNull(),
}));

export const fileStorage = table("file_storage", (t) => ({
  id: t.varchar().primaryKey(),
  filename: t.varchar().notNull(),
  key: t.varchar().notNull(),
  size: t.integer().notNull(),
  contentType: t.varchar().notNull(),
  createdAt: date.notNull(),
}));

export const editors = table("editors", (t) => ({
  id: t.varchar().primaryKey(),
  content: t.text(),
  createdAt: date.notNull(),
  updatedAt: date.notNull(),
}));

export const editorFiles = table(
  "editor_files",
  (t) => ({
    editorId: t
      .varchar()
      .notNull()
      .references(() => editors.id, { onDelete: "cascade" }),
    fileId: t
      .varchar()
      .notNull()
      .references(() => fileStorage.id, { onDelete: "restrict" }),
  }),
  (t) => [
    primaryKey({
      columns: [t.editorId, t.fileId],
    }),
  ],
);
