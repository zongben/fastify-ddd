import { asFunction } from "awilix";
import { makeUserRepository } from "./infra/user.repository.js";
import { makeLoginHandler } from "./application/login.handler.js";
import { makeRegisterHandler } from "./application/register.handler.js";
import { FastifyInstance } from "fastify";
import { userController } from "./user.controller.js";

export const userModule = async (fastify: FastifyInstance) => {
  fastify.diContainer.register({
    userRepository: asFunction(makeUserRepository).singleton(),
    loginHandler: asFunction(makeLoginHandler).singleton(),
    registerHandler: asFunction(makeRegisterHandler).singleton(),
  });
  await fastify.register(userController, { prefix: "/user" });
};
