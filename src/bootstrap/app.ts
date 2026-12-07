import { fastifyAwilixPlugin } from "@fastify/awilix";
import fastifyEnv, { type FastifyEnvOptions } from "@fastify/env";
import type { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import type { FastifyError } from "fastify";
import { replyHttpPlugin } from "../shared/reply.plugin.js";
import type { Env } from "./env.js";
import Fastify from "fastify";
import { modules } from "./modules.js";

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

  await fastify.register(replyHttpPlugin);
  await fastify.register(fastifyAwilixPlugin);

  fastify.setErrorHandler((err: FastifyError, req, reply) => {
    if (err.validation) {
      return reply.BadRequest({
        code: "VALIDATION_ERROR",
        message: err.message,
      });
    }

    req.log.error(err);
    return reply.InternalServerError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Internal Server Error",
    });
  });

  fastify.setNotFoundHandler((_, reply) => {
    return reply.NotFound({
      code: "URL_NOT_FOUND",
      message: "URL Not Found",
    });
  });

  await fastify.register(modules(env));

  return fastify;
};
