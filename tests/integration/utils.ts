import { DbClient } from "../../src/modules/shared/drizzle/client";

export const cleanupDb = async (db: DbClient) => {
  await db.$client.query("TRUNCATE TABLE users RESTART IDENTITY CASCADE");
};
