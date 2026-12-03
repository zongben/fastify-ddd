import { diContainer } from "@fastify/awilix";
import { JWT } from "@fastify/jwt";
import { makeDrizzle } from "../database/drizzle.js";
import { asFunction, asValue } from "awilix";
import { makeCryptService } from "../services/crypt.service.js";
import { makeJwtService } from "../services/jwt.service.js";
import { makeUserModule } from "../modules/user/user.module.js";
import { makeAuthModule } from "../modules/auth/auth.module.js";

export const initContainer = (deps: { url: string; jwt: JWT }) => {
  const { url, jwt } = deps;

  diContainer.register({
    db: asValue(makeDrizzle({ url })),
  });

  diContainer.register({
    cryptService: asFunction(makeCryptService).singleton(),
    jwtService: asValue(makeJwtService({ jwt })),
  });

  makeUserModule();
  makeAuthModule();
};
