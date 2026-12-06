import "dotenv/config";
import { makeApp } from "./bootstrap/app.js";
import { envSchema } from "./bootstrap/env.js";

try {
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
