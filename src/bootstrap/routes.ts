import { type FastifyInstance } from "fastify";
import { userModule } from "../modules/user/user.module.js";

const anonymousRoutes = (fastify: FastifyInstance) => {
  fastify.register(userModule);
};

const jwtAuthRoutes = (fastify: FastifyInstance) => {
  fastify.addHook("onRequest", async (req) => {
    await req.jwtVerify();
  });
};

export const registerApiRoutes = (fastify: FastifyInstance) => {
  fastify.register(anonymousRoutes);
  fastify.register(jwtAuthRoutes);
};
