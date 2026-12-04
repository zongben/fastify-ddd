import type { JWT } from "@fastify/jwt";

export interface IJwtService {
  sign(payload: object): string;
}

export const makeJwtService = (deps: { jwt: JWT }): IJwtService => {
  const { jwt } = deps;

  return {
    sign: (payload: object) => {
      return jwt.sign(payload);
    },
  };
};
