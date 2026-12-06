import { asFunction } from "awilix";
import { makeCryptService } from "../services/crypt.service.js";
import { makeJwtService } from "../services/jwt.service.js";
import type { FastifyInstance } from "fastify";

export const initContainer = () => async (fastify: FastifyInstance) => {
  fastify.diContainer.register({
    cryptService: asFunction(makeCryptService).singleton(),
    jwtService: asFunction(makeJwtService).singleton(),
  });
};
