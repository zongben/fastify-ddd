import type { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import type { Env } from "./bootstrap/env.js";
import type { Err } from "./shared/responses.js";
import { fileURLToPath } from "url";
import Fastify, { type FastifyError } from "fastify";
import path from "path";
import fastifyEnv from "@fastify/env";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import jwt from "@fastify/jwt";
import { fastifyAwilixPlugin } from "@fastify/awilix";
import { replyHttpPlugin } from "./shared/reply.plugin.js";
import { globalDeps } from "./bootstrap/container.js";
import { registerApiRoutes } from "./bootstrap/routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const makeApp = async () => {
  const fastify = Fastify({
    logger: true,
  }).withTypeProvider<TypeBoxTypeProvider>();

  await fastify.register(fastifyEnv, {
    schema: {
      type: "object",
      required: ["DATABASE_URL", "JWT_KEY"],
      properties: {
        DATABASE_URL: {
          type: "string",
        },
        JWT_KEY: {
          type: "string",
        },
      },
    },
    dotenv: {
      path: path.join(__dirname, ".env"),
    },
  });

  await fastify.register(swagger, {
    openapi: {
      info: {
        title: "fastify-ddd",
        description: "API documentation with Swagger",
        version: "1.0.0",
      },
      servers: [
        {
          url: "http://localhost:3000",
          description: "local",
        },
      ],
    },
  });

  await fastify.register(swaggerUI, {
    routePrefix: "/docs",
    uiConfig: {
      docExpansion: "list",
    },
  });

  const env = fastify.getEnvs<Env>();

  await fastify.register(jwt, {
    secret: env.JWT_KEY,
    sign: {
      expiresIn: "30d",
    },
  });

  await fastify.register(fastifyAwilixPlugin);
  await fastify.register(replyHttpPlugin);

  await fastify.register(
    globalDeps({
      url: env.DATABASE_URL,
      jwt: fastify.jwt,
    }),
  );

  await fastify.register(registerApiRoutes, { prefix: "/api" });

  fastify.setErrorHandler((err: FastifyError, _, reply) => {
    const statusCode = err.statusCode ?? 500;

    if (statusCode >= 500) {
      fastify.log.error(err);
      return reply.status(statusCode).send({
        code: "INTERNAL_SERVER_ERROR",
        message: "Internal Server Error",
      } satisfies Err);
    }

    return reply.status(statusCode).send({
      code: err.code,
      message: err.message,
    } satisfies Err);
  });

  fastify.setNotFoundHandler((_, reply) => {
    return reply.status(404).send({
      code: "NOT_FOUND",
      message: "Not Found",
    } satisfies Err);
  });

  return fastify;
};

try {
  const app = await makeApp();
  const address = await app.listen({ port: 3000 });
  app.log.info(`server listening on ${address}`);
  app.log.info(`swagger-ui on ${address}/docs`);
} catch (err) {
  console.error("Failed to start server:", err);
  process.exit(1);
}
