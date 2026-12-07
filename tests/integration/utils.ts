import type { DbClient } from "../../src/modules/drizzle/client.ts";

export const cleanupDb = async (db: DbClient) => {
  await db.$client.query("TRUNCATE TABLE users RESTART IDENTITY CASCADE");
};
