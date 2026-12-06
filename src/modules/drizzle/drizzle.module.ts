import type { FastifyInstance } from "fastify";
import { makeDbClient } from "./client.js";
import { asValue } from "awilix";

export const drizzleModule =
  (deps: { url: string }) => async (fastify: FastifyInstance) => {
    const db = makeDbClient(deps);

    fastify.addHook("onClose", async () => {
      await db.close();
    });
    await db.connect();

    fastify.diContainer.register({
      db: asValue(db.client),
    });
  };
