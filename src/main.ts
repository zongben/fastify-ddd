import dotenv from "dotenv";
import { makeApp } from "./bootstrap/app.js";
import { envSchema } from "./bootstrap/env.js";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

try {
  dotenv.config({
    path: path.join(__dirname, ".env"),
  });

  const env = process.env;
  const port = parseInt(env.PORT ?? "3000", 10);

  const app = await makeApp({
    env: {
      data: env,
      schema: envSchema,
    },
  });

  const address = await app.listen({ port });
  app.log.info(`server listening on ${address}`);
  app.log.info(`swagger-ui on ${address}/docs`);
} catch (err) {
  console.error("Failed to start server:", err);
  process.exit(1);
}
