import { DbClient } from "../../src/db/client";

export const cleanupDb = async (db: DbClient) => {
  await db.$client.query("TRUNCATE TABLE users RESTART IDENTITY CASCADE");
};
