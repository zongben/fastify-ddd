import type { JWT } from "@fastify/jwt";
import type { IJwtService } from "../modules/ports.js";

export const makeJwtService = (deps: { jwt: JWT }): IJwtService => {
  const { jwt } = deps;

  return {
    sign: (payload: object) => {
      return jwt.sign(payload);
    },
  };
};
