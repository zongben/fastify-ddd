import { drizzle } from 'drizzle-orm/node-postgres';

export type DbClient = ReturnType<typeof makeDbClient>;

export const makeDbClient = (deps: { url: string }) => {
  const { url } = deps;
  return drizzle(url);
};
