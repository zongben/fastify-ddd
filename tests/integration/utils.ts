import { inject } from "vitest";
import { makeDbClient } from "../../src/db/client";

export const cleanupDb = async () => {
  const db = makeDbClient({ url: inject("DATABASE_URL") });
  const pool = db.$client;
  try {
    await pool.query("TRUNCATE TABLE users RESTART IDENTITY CASCADE");
  } finally {
    await pool.end();
  }
};
