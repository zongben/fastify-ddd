import { asFunction, asValue } from "awilix";
import type { FastifyInstance } from "fastify";
import { makeCryptService } from "./crypt.service.js";
import { makeJwtService } from "./jwt.service.js";

export const serviceModule =
  (deps: {
    jwt: {
      secret: string;
    };
  }) =>
  async (fastify: FastifyInstance) => {
    fastify.diContainer.register({
      cryptService: asFunction(makeCryptService).singleton(),
      jwtService: asValue(
        makeJwtService(fastify)({
          secret: deps.jwt.secret,
        }),
      ),
    });
  };
