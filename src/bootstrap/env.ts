import type { FastifyEnvOptions } from "@fastify/env";

export interface Env {
  [key: string]: unknown;
  DATABASE_URL: string;
  JWT_KEY: string;
  NODE_ENV: "development" | "production" | "test";
  ENABLE_SWAGGER: boolean;
}

export const envSchema: NonNullable<FastifyEnvOptions["schema"]> = {
  type: "object",
  required: ["DATABASE_URL", "JWT_KEY", "NODE_ENV"],
  properties: {
    DATABASE_URL: {
      type: "string",
    },
    JWT_KEY: {
      type: "string",
    },
    NODE_ENV: {
      type: "string",
      enum: ["development", "production", "test"],
    },
    ENABLE_SWAGGER: {
      type: "boolean",
      default: false,
    },
  },
};
