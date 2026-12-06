import type { FastifyInstance } from "fastify";
import { drizzleModule } from "../modules/shared/drizzle/drizzle.module.js";
import type { Env } from "./env.js";
import { jwtModule } from "../modules/shared/jwt/jwt.module.js";
import { serviceModule } from "../modules/services/service.module.js";
import { swaggerModule } from "../modules/shared/swagger/swagger.module.js";

export const modules = (env: Env) => async (fastify: FastifyInstance) => {
  if (env.SWAGGER_ENABLED) {
    await fastify.register(swaggerModule);
  }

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
