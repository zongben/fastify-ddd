import { FastifyInstance } from "fastify";
import { UserController } from "./user.controller.js";
import { RegisterSchema } from "./schemas/register.js";

export const makeUserRoutes = (fastify: FastifyInstance) => {
  const userController =
    fastify.diContainer.resolve<UserController>("userController");

  fastify.register(
    (instance) => {
      instance.post(
        "/register",
        { schema: RegisterSchema },
        userController.register,
      );
    },
    { prefix: "/user" },
  );
};
