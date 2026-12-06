import type { FastifyInstance } from "fastify";
import { drizzleModule } from "../modules/drizzle/drizzle.module.js";
import type { Env } from "./env.js";
import { serviceModule } from "../services/service.module.js";

export const modules = (env: Env) => async (fastify: FastifyInstance) => {
  await fastify.register(
    drizzleModule({
      url: env.DATABASE_URL,
    }),
  );

  await fastify.register(
    serviceModule({
      jwt: {
        secret: env.JWT_KEY,
      },
    }),
  );
};
