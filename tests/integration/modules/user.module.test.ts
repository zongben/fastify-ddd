import { afterAll, beforeAll, describe, expect, inject, test } from "vitest";
import { makeApp } from "../../../src/bootstrap/app.js";
import { envSchema } from "../../../src/bootstrap/env.js";
import { cleanupDb } from "../utils.js";
import { ERROR_CODES } from "../../../src/modules/api/user/application/error.code.js";

describe("User module", () => {
  const databaseUrl = inject("DATABASE_URL");
  let app: Awaited<ReturnType<typeof makeApp>>;

  beforeAll(async () => {
    app = await makeApp({
      env: {
        data: {
          DATABASE_URL: databaseUrl,
          JWT_KEY: "integration-test-secret",
          NODE_ENV: "test",
        },
        schema: envSchema,
      },
    });
  });

  afterAll(async () => {
    await cleanupDb(app.diContainer.resolve("db"));
    await app.close();
  });

  test("registers a user", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/user/register",
      payload: {
        account: "register-account",
        password: "password",
        username: "register-user",
      },
    });

    expect(response.statusCode).toBe(201);
    expect(response.json()).toMatchObject({
      data: {
        account: "register-account",
      },
    });
    expect(response.json().data.id).toEqual(expect.any(String));
  });

  test("rejects a duplicate account", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/user/register",
      payload: {
        account: "register-account",
        password: "password",
        username: "another-user",
      },
    });

    expect(response.statusCode).toBe(409);
    expect(response.json().err).toMatchObject({
      code: ERROR_CODES.ACCOUNT_IS_USED,
    });
  });

  test("login with valid credentials", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/user/login",
      payload: {
        account: "register-account",
        password: "password",
      },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json().data.token).toEqual(expect.any(String));
  });

  test("rejects invalid credentials", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/user/login",
      payload: {
        account: "register-account",
        password: "wrong-password",
      },
    });

    expect(response.statusCode).toBe(401);
    expect(response.json().err).toMatchObject({
      code: ERROR_CODES.LOGIN_FAILED,
    });
  });
});
