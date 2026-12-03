import { type FastifyInstance } from "fastify";
import { makeAuthRoutes } from "../modules/auth/presentation/auth.route.js";
import { makeUserRoutes } from "../modules/user/presentation/user.route.js";

const anonymousRoutes = (fastify: FastifyInstance) => {
  makeAuthRoutes(fastify);
};

const jwtAuthRoutes = (fastify: FastifyInstance) => {
  fastify.addHook("onRequest", async (req) => {
    await req.jwtVerify();
  });
  makeUserRoutes(fastify);
};

export const registerApiRoutes = (fastify: FastifyInstance) => {
  fastify.register(anonymousRoutes);
  fastify.register(jwtAuthRoutes);
};
