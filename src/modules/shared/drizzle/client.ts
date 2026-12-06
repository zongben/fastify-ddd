import { drizzle } from "drizzle-orm/node-postgres";

export type DbClient = ReturnType<typeof makeDbClient>["client"];

export const makeDbClient = (deps: { url: string }) => {
  const { url } = deps;
  const db = drizzle(url);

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
