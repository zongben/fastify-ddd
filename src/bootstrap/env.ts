import type { FastifyEnvOptions } from "@fastify/env";

export interface Env {
  [key: string]: unknown;
  DATABASE_URL: string;
  JWT_KEY: string;
}

export const envSchema: NonNullable<FastifyEnvOptions["schema"]> = {
  type: "object",
  required: ["DATABASE_URL", "JWT_KEY"],
  properties: {
    DATABASE_URL: {
      type: "string",
    },
    JWT_KEY: {
      type: "string",
    },
  },
};
