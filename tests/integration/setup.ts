import type { TestProject } from "vitest/node";
import { PostgreSqlContainer } from "@testcontainers/postgresql";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import type { StartedPostgreSqlContainer } from "@testcontainers/postgresql";
import { makeDbClient } from "../../src/modules/shared/drizzle/client.ts";

let container: StartedPostgreSqlContainer;

export default async function setup(project: TestProject) {
  container = await new PostgreSqlContainer("postgres:18-alpine")
    .withDatabase("app_test")
    .withUsername("test")
    .withPassword("test")
    .start();

  const connstr = container.getConnectionUri();

  const db = makeDbClient({ url: connstr });

  try {
    await migrate(db.client, {
      migrationsFolder: "./migrations",
    });
  } catch (error) {
    await db.close();
    await container.stop();
    throw error;
  }

  await db.close();
  project.provide("DATABASE_URL", connstr);

  return async () => {
    await container.stop();
  };
}

declare module "vitest" {
  export interface ProvidedContext {
    DATABASE_URL: string;
  }
}
