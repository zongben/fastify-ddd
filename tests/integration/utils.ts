import { inject } from "vitest";
import { makeDbClient } from "../../src/db/client";

export const cleanupDb = async () => {
  const db = makeDbClient({ url: inject("DATABASE_URL") });
  try {
    await db.client.$client.query(
      "TRUNCATE TABLE users RESTART IDENTITY CASCADE",
    );
  } finally {
    await db.close();
  }
};
