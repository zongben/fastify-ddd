import type { FastifyInstance } from "fastify";
import { drizzleModule } from "../modules/drizzle/drizzle.module.js";
import type { Env } from "./env.js";
import { jwtModule } from "../modules/jwt/jwt.module.js";
import { swaggerModule } from "../modules/swagger/swagger.module.js";
import { apiModule } from "../modules/api/api.module.js";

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
