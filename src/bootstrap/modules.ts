import type { FastifyInstance } from "fastify";
import { drizzleModule } from "../modules/drizzle/drizzle.module.js";
import type { Env } from "./env.js";
import { jwtModule } from "../modules/jwt/jwt.module.js";
import { serviceModule } from "../services/service.module.js";

export const modules = (env: Env) => async (fastify: FastifyInstance) => {
  await fastify.register(drizzleModule, {
    url: env.DATABASE_URL,
  });

  await fastify.register(jwtModule, {
    name: "jwt",
    secret: env.JWT_KEY,
    expiresIn: "1h",
  });

  await fastify.register(serviceModule);
};
