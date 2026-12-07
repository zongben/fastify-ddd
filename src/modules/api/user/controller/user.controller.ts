import { CreatedResponse, OkResponse } from "../../../../shared/responses.js";
import { matchResult } from "../../../../shared/result.js";
import type { FastifyTypeBox } from "../../../../shared/types.ts";
import type { LoginHandler } from "../application/login.handler.js";
import type { RegisterHandler } from "../application/register.handler.js";
import { errResponse } from "../contract/err.responses.js";
import { LoginSchema } from "../contract/login.schema.js";
import { RegisterSchema } from "../contract/register.schema.js";

export const makeUserController = (deps: {
  registerHandler: RegisterHandler;
  loginHandler: LoginHandler;
}) => {
  const { registerHandler, loginHandler } = deps;

  return async (fastify: FastifyTypeBox) => {
    fastify.post(
      "/register",
      {
        schema: RegisterSchema,
        config: {
          auth: "anonymous",
        },
      },
      async (req, reply) => {
        const { account, password, username } = req.body;

        const result = await registerHandler({
          account,
          password,
          username,
        });

        matchResult(result, {
          ok: (v) => {
            const { id, account } = v;
            return CreatedResponse(reply, {
              id,
              account,
            });
          },
          err: errResponse(reply),
        });
      },
    );
    fastify.post(
      "/login",
      {
        schema: LoginSchema,
        config: {
          auth: "anonymous",
        },
      },
      async (req, reply) => {
        const { account, password } = req.body;

        const result = await loginHandler({
          account,
          password,
        });
        matchResult(result, {
          ok: (v) => {
            return OkResponse(reply, {
              token: v.token,
            });
          },
          err: errResponse(reply),
        });
      },
    );
  };
};
