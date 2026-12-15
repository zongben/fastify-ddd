import { type FastifyInstance, type FastifyPluginAsync } from "fastify";
import { userModule } from "./user/user.module.js";
import { asFunction, asValue } from "awilix";
import { makeFileService } from "./services/file.service.js";
import { makeLocalStorageService } from "./services/storage.service.js";

declare module "fastify" {
  interface FastifyContextConfig {
    auth?: "jwt" | "anonymous";
  }
}

const modules: FastifyPluginAsync[] = [userModule];

export const apiModule = async (
  fastify: FastifyInstance,
  options: { rootDir: string },
) => {
  const { rootDir } = options;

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

  fastify.diContainer.register({
    fileService: asValue(
      makeFileService({
        db: fastify.diContainer.resolve("db"),
        storageService: makeLocalStorageService({ rootDir }),
      }),
    ),
    storageService: asFunction(makeLocalStorageService).singleton(),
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
