import { JWT } from "@fastify/jwt";
import { makeDrizzle } from "../database/drizzle.js";
import { asFunction, asValue } from "awilix";
import { makeCryptService } from "../services/crypt.service.js";
import { makeJwtService } from "../services/jwt.service.js";
import { FastifyInstance } from "fastify";

export const registerGlobalDeps =
  (deps: { url: string; jwt: JWT }) => async (fastify: FastifyInstance) => {
    const { url, jwt } = deps;

    fastify.diContainer.register({
      db: asValue(makeDrizzle({ url })),
    });

    fastify.diContainer.register({
      cryptService: asFunction(makeCryptService).singleton(),
      jwtService: asValue(makeJwtService({ jwt })),
    });
  };
