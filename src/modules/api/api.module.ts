import type { FastifyInstance, FastifyPluginAsync } from "fastify";
import { userModule } from "./user/user.module.ts";

const registerApiRoutes =
  (modules: FastifyPluginAsync[]) => async (fastify: FastifyInstance) => {
    for (const module of modules) {
      await fastify.register(module, { prefix: "/api" });
    }
  };

export const apiModule = async (fastify: FastifyInstance) => {
  fastify.addHook("onRequest", async (req, reply) => {
    if (req.routeOptions.config.auth == "anonymous") {
      return;
    }

    try {
      await req.jwtVerify();
    } catch (err: unknown) {
      return reply.Unauthorized({
        code: "UNAUTHORIZED",
        message: err instanceof Error ? err.message : "Unauthorized",
      });
    }
  });

  await fastify.register(registerApiRoutes([userModule]));
};
