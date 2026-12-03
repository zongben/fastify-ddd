import { diContainer } from "@fastify/awilix";
import { makeAuthUseCases } from "./application/index.js";
import { makeAuthController } from "./presentation/auth.controller.js";
import { asFunction } from "awilix";
import { makeAuthRepository } from "./infra/auth.repository.js";

export const makeAuthModule = () => {
  diContainer.register({
    authController: asFunction(makeAuthController).singleton(),
    authUseCases: asFunction(makeAuthUseCases).singleton(),
    authRepository: asFunction(makeAuthRepository).singleton(),
  });
};
