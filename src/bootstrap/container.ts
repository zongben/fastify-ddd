import type { JWT } from "@fastify/jwt";
import { makeDbClient } from "../db/client.js";
import { asFunction, asValue } from "awilix";
import { makeCryptService } from "../services/crypt.service.js";
import { makeJwtService } from "../services/jwt.service.js";
import type { FastifyInstance } from "fastify";

export const globalDeps =
  (deps: { url: string; jwt: JWT }) => async (fastify: FastifyInstance) => {
    const { url, jwt } = deps;

    fastify.diContainer.register({
      db: asValue(makeDbClient({ url })),
    });

    fastify.diContainer.register({
      cryptService: asFunction(makeCryptService).singleton(),
      jwtService: asValue(makeJwtService({ jwt })),
    });
  };
