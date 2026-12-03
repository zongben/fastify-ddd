import { type FastifyInstance } from "fastify";
import { userModule } from "../modules/user/user.module.js";

const anonymousRoutes = async (fastify: FastifyInstance) => {
  await fastify.register(userModule);
};

const jwtAuthRoutes = async (fastify: FastifyInstance) => {
  fastify.addHook("onRequest", async (req) => {
    await req.jwtVerify();
  });
};

export const registerApiRoutes = async (fastify: FastifyInstance) => {
  await fastify.register(anonymousRoutes, { prefix: "/public" });
  await fastify.register(jwtAuthRoutes);
};
