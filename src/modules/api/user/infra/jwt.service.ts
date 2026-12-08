import type { JWT } from "@fastify/jwt";
import type { IJwtService } from "../application/ports.js";

export const makeJwtService = (deps: { jwt: JWT }): IJwtService => {
  const { jwt } = deps;

  return {
    sign: (payload: object) => jwt.sign(payload),
  };
};
