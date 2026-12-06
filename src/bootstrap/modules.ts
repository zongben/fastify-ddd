import type { FastifyInstance } from "fastify";
import { drizzleModule } from "../modules/drizzle/drizzle.module.js";
import type { Env } from "./env.js";
import { jwtModule } from "../modules/jwt/jwt.module.js";

export const modules = (env: Env) => async (fastify: FastifyInstance) => {
  await fastify.register(
    jwtModule({
      secret: env.JWT_KEY,
    }),
  );

  await fastify.register(
    drizzleModule({
      url: env.DATABASE_URL,
    }),
  );
};
