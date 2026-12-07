import type { FastifyInstance } from "fastify";
import { makeDbClient } from "./client.js";
import { asValue } from "awilix";
import fp from "fastify-plugin";

export const drizzleModule = fp(
  async (
    fastify: FastifyInstance,
    options: {
      url: string;
    },
  ) => {
    const db = makeDbClient({ url: options.url });

    fastify.addHook("onClose", async () => {
      await db.close();
    });
    await db.connect();

    fastify.diContainer.register({
      db: asValue(db.client),
    });
  },
);
