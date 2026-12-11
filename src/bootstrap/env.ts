import type { FastifyEnvOptions } from "@fastify/env";

export interface Env {
  [key: string]: unknown;
  DATABASE_URL: string;
  JWT_KEY: string;
  NODE_ENV: "development" | "production" | "test";
  SWAGGER_ENABLED: boolean;
  FILE_STORAGE_ROOT_DIR: string;
}

export const envSchema: NonNullable<FastifyEnvOptions["schema"]> = {
  type: "object",
  required: ["DATABASE_URL", "JWT_KEY", "NODE_ENV", "FILE_STORAGE_ROOT_DIR"],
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
    SWAGGER_ENABLED: {
      type: "boolean",
      default: false,
    },
    FILE_STORAGE_ROOT_DIR: {
      type: "string",
    },
  },
};
