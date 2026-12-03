import { FastifyInstance } from "fastify";
import { AuthController } from "./auth.controller.js";
import { LoginSchema } from "./schemas/login.js";

export const makeAuthRoutes = (fastify: FastifyInstance) => {
  const authController =
    fastify.diContainer.resolve<AuthController>("authController");

  fastify.register(
    (instance) => {
      instance.post("/login", { schema: LoginSchema }, authController.login);
    },
    { prefix: "/auth" },
  );
};
