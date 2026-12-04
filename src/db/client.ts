import { drizzle } from 'drizzle-orm/node-postgres';

export type DbClient = ReturnType<typeof makeDrizzle>;

export const makeDrizzle = (deps: { url: string }) => {
  const { url } = deps;
  return drizzle(url);
};
