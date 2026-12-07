import { asFunction } from "awilix";
import { makeUserRepository } from "./infra/user.repository.js";
import { makeLoginHandler } from "./application/login.handler.js";
import { makeRegisterHandler } from "./application/register.handler.js";
import type { FastifyInstance } from "fastify";
import { makeUserController } from "./controller/user.controller.js";

export const userModule = async (fastify: FastifyInstance) => {
  const c = fastify.diContainer.createScope().register({
    userRepository: asFunction(makeUserRepository).singleton(),
    loginHandler: asFunction(makeLoginHandler),
    registerHandler: asFunction(makeRegisterHandler),
  });

  await fastify.register(
    makeUserController({
      registerHandler: c.resolve("registerHandler"),
      loginHandler: c.resolve("loginHandler"),
    }),
    { prefix: "/user" },
  );
};
