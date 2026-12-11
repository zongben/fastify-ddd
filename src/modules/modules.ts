import type { FastifyInstance } from "fastify";
import { drizzleModule } from "./drizzle/drizzle.module.js";
import type { Env } from "../bootstrap/env.js";
import { jwtModule } from "./jwt/jwt.module.js";
import { swaggerModule } from "./swagger/swagger.module.js";
import { apiModule } from "./api/api.module.js";

export const modules = (env: Env) => async (fastify: FastifyInstance) => {
  if (env.SWAGGER_ENABLED) {
    await fastify.register(swaggerModule);
  }
  await fastify.register(drizzleModule, {
    url: env.DATABASE_URL,
  });
  await fastify.register(jwtModule, {
    namespace: "jwt",
    secret: env.JWT_KEY,
    expiresIn: "1h",
  });
  await fastify.register(apiModule, {
    rootDir: env.FILE_STORAGE_ROOT_DIR,
  });
};
