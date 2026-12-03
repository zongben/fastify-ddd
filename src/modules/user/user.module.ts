import { diContainer } from "@fastify/awilix";
import { asFunction } from "awilix";
import { makeUserRepository } from "./infra/user.repository.js";
import { makeUserController } from "./presentation/user.controller.js";
import { makeUserUseCases } from "./application/index.js";

export const makeUserModule = () => {
  diContainer.register({
    userController: asFunction(makeUserController).singleton(),
    userUseCases: asFunction(makeUserUseCases).singleton(),
    userRepository: asFunction(makeUserRepository).singleton(),
  });
};
