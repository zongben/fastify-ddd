import type { JWT } from "@fastify/jwt";
import type { IJwtService } from "../user/application/ports.js";

export const makeJwtService = (deps: { jwt: JWT }): IJwtService => {
  const { jwt } = deps;

  return {
    sign: (payload: object) => jwt.sign(payload),
  };
};
