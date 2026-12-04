import { fastifyAwilixPlugin } from "@fastify/awilix";
import fastifyEnv, { type FastifyEnvOptions } from "@fastify/env";
import type { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import type { FastifyError } from "fastify";
import { replyHttpPlugin } from "../shared/reply.plugin.js";
import type { Err } from "../shared/responses.js";
import { initContainer } from "./container.js";
import type { Env } from "./env.js";
import { registerApiRoutes } from "./routes.js";
import Fastify from "fastify";
import jwt from "@fastify/jwt";
import { swaggerPlugin } from "./swagger.js";

export const makeApp = async (options: {
  env: {
    schema: NonNullable<FastifyEnvOptions["schema"]>;
    data: Env | Record<string, unknown>;
  };
}) => {
  const fastify = Fastify({
    logger: true,
  }).withTypeProvider<TypeBoxTypeProvider>();

  await fastify.register(fastifyEnv, options.env);
  const env = fastify.getEnvs<Env>();

  if (env.ENABLE_SWAGGER) {
    await fastify.register(swaggerPlugin);
  }

  await fastify.register(jwt, {
    secret: env.JWT_KEY,
    sign: {
      expiresIn: "30d",
    },
  });

  await fastify.register(fastifyAwilixPlugin);
  await fastify.register(replyHttpPlugin);

  await fastify.register(
    initContainer({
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
      code: "URL_NOT_FOUND",
      message: "Url Not Found",
    } satisfies Err);
  });

  return fastify;
};
