import jwt from "@fastify/jwt";
import type { IJwtService } from "../modules/ports.js";
import type { FastifyInstance } from "fastify";

export const makeJwtService = (fastify: FastifyInstance) => {
  return (deps: { secret: string }): IJwtService => {
    const { secret } = deps;

    fastify.register(jwt, {
      secret,
      sign: {
        expiresIn: "30d",
      },
    });

    return {
      sign: (payload: object) => {
        return fastify.jwt.sign(payload);
      },
    };
  };
};
