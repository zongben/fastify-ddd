import { asFunction } from "awilix";
import { makeUserRepository } from "./infra/user.repository.js";
import { makeLoginHandler } from "./application/login.handler.js";
import { makeRegisterHandler } from "./application/register.handler.js";
import type { FastifyInstance } from "fastify";
import { makeUserController } from "./controller/user.controller.js";
import { makeCryptService } from "../services/crypt.service.js";
import { makeJwtService } from "../services/jwt.service.js";

export const userModule = async (fastify: FastifyInstance) => {
  const c = fastify.diContainer.createScope().register({
    userRepository: asFunction(makeUserRepository),
    loginHandler: asFunction(makeLoginHandler),
    registerHandler: asFunction(makeRegisterHandler),
    cryptService: asFunction(makeCryptService),
    jwtService: asFunction(makeJwtService),
  });

  await fastify.register(
    makeUserController({
      registerHandler: c.resolve("registerHandler"),
      loginHandler: c.resolve("loginHandler"),
    }),
    { prefix: "/user" },
  );
};
