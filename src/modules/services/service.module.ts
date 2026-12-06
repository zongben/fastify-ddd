import { asFunction } from "awilix";
import type { FastifyInstance } from "fastify";
import { makeCryptService } from "./crypt.service.js";
import { makeJwtService } from "./jwt.service.js";

export const serviceModule = async (fastify: FastifyInstance) => {
  fastify.diContainer.register({
    cryptService: asFunction(makeCryptService).singleton(),
    jwtService: asFunction(makeJwtService).singleton(),
  });
};
