import { drizzle } from "drizzle-orm/node-postgres";

export type DbClient = ReturnType<typeof makeDbClient>;

export const makeDbClient = (deps: { url: string }) => {
  const { url } = deps;
  return drizzle(url);
};

export const closeDbClient = async (db: DbClient) => {
  await db.$client.end();
};

export const connectDbClient = async (db: DbClient) => {
  const client = await db.$client.connect();
  try {
    await client.query("SELECT 1");
  } finally {
    client.release();
  }
};
