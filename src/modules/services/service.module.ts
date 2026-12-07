import { asFunction } from "awilix";
import type { FastifyInstance } from "fastify";
import { makeCryptService } from "./crypt.service.js";
import { makeJwtService } from "./jwt.service.js";
import fp from "fastify-plugin";

export const serviceModule = fp(async (fastify: FastifyInstance) => {
  fastify.diContainer.register({
    cryptService: asFunction(makeCryptService).singleton(),
    jwtService: asFunction(makeJwtService).singleton(),
  });
});
