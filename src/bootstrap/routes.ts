import { type FastifyInstance, type FastifyPluginAsync } from "fastify";

import { userModule } from "../modules/user/user.module.js";
import type { Err } from "../shared/responses.js";

const anonymousRoutes =
  (modules: FastifyPluginAsync[]): FastifyPluginAsync =>
  async (fastify) => {
    for (const mod of modules) {
      await fastify.register(mod);
    }
  };

const jwtAuthRoutes =
  (modules: FastifyPluginAsync[]): FastifyPluginAsync =>
  async (fastify) => {
    fastify.addHook("onRequest", async (req, reply) => {
      try {
        await req.jwtVerify();
      } catch (err: unknown) {
        return reply.status(401).send({
          code: "UNAUTHORIZED",
          message: err instanceof Error ? err.message : "Unauthorized",
        } satisfies Err);
      }
    });

    for (const mod of modules) {
      await fastify.register(mod);
    }
  };

export const registerApiRoutes = async (fastify: FastifyInstance) => {
  await fastify.register(anonymousRoutes([userModule]));
  await fastify.register(jwtAuthRoutes([]));
};
