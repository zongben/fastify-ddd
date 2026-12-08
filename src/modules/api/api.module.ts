import type { FastifyInstance, FastifyPluginAsync } from "fastify";
import { userModule } from "./user/user.module.js";
import { serviceModule } from "./services/service.module.js";

declare module "fastify" {
  interface FastifyContextConfig {
    auth?: "jwt" | "anonymous";
  }
}

const modules: FastifyPluginAsync[] = [userModule];

export const apiModule = async (fastify: FastifyInstance) => {
  await fastify.register(serviceModule);

  fastify.addHook("onRequest", async (req, reply) => {
    if (req.routeOptions.config?.auth === "anonymous") {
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

  await fastify.register(
    async (api) => {
      for (const module of modules) {
        await api.register(module);
      }
    },
    { prefix: "/api" },
  );
};
