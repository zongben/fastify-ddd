import type { JWT } from "@fastify/jwt";
import { asFunction, asValue } from "awilix";
import { makeCryptService } from "../services/crypt.service.js";
import { makeJwtService } from "../services/jwt.service.js";
import type { FastifyInstance } from "fastify";
import { makeDbClient } from "../db/client.js";

export const initContainer =
  (deps: { url: string; jwt: JWT }) => async (fastify: FastifyInstance) => {
    const { url, jwt } = deps;
    const db = makeDbClient({ url });

    fastify.addHook("onClose", async () => {
      await db.close();
    });

    await db.connect();

    fastify.diContainer.register({
      db: asValue(db.client),
    });

    fastify.diContainer.register({
      cryptService: asFunction(makeCryptService).singleton(),
      jwtService: asValue(makeJwtService({ jwt })),
    });
  };
