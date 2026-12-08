import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "../../db/schema.js";
import { defineRelations } from "drizzle-orm";

export type DbClient = ReturnType<typeof makeDbClient>["client"];

export const makeDbClient = (deps: { url: string }) => {
  const { url } = deps;
  const db = drizzle(url, {
    relations: defineRelations(schema),
  });

  return {
    client: db,
    close: async () => {
      await db.$client.end();
    },
    connect: async () => {
      const client = await db.$client.connect();
      try {
        await client.query("SELECT 1");
      } finally {
        client.release();
      }
    },
  };
};
