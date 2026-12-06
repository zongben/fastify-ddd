import { type FastifyInstance } from "fastify";
import jwt from "@fastify/jwt";
import { asValue } from "awilix";

export const jwtModule =
  (deps: { secret: string }) => async (fastify: FastifyInstance) => {
    const { secret } = deps;

    await fastify.register(jwt, {
      secret,
      sign: {
        expiresIn: "30d",
      },
    });

    fastify.diContainer.register({
      jwt: asValue(fastify.jwt),
    });
  };
