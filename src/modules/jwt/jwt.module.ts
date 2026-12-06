import { asValue } from "awilix";
import jwt, { type JWT } from "@fastify/jwt";
import type { FastifyInstance } from "fastify";

export const jwtModule = async (
  fastify: FastifyInstance,
  options: {
    name: string;
    secret: string;
    expiresIn: string;
  },
) => {
  await fastify.register(jwt, {
    secret: options.secret,
    sign: {
      expiresIn: options.expiresIn,
    },
    namespace: options.name,
  });

  fastify.diContainer.register({
    [options.name]: asValue(
      (fastify.jwt as unknown as Record<string, JWT>)[options.name],
    ),
  });
};
