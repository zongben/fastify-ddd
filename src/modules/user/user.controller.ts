import { OkResponse } from "../../shared/responses.js";
import { matchResult } from "../../shared/result.js";
import { FastifyTypeBox } from "../../shared/types.js";
import { LoginHandler } from "./application/login.handler.js";
import { RegisterHandler } from "./application/register.handler.js";
import { errResponse } from "./contract/err.responses.js";
import { LoginSchema } from "./contract/login.js";
import { RegisterSchema } from "./contract/register.js";

export const userController = async (fastify: FastifyTypeBox) => {
  fastify.post("/register", { schema: RegisterSchema }, async (req, reply) => {
    const { account, password, username } = req.body;

    const handler =
      fastify.diContainer.resolve<RegisterHandler>("registerHandler");

    const result = await handler({
      account,
      password,
      username,
    });

    matchResult(result, {
      ok: (v) => {
        const { id, account } = v;
        return OkResponse(reply, {
          id,
          account,
        });
      },
      err: errResponse(reply),
    });
  });
  fastify.post("/login", { schema: LoginSchema }, async (req, reply) => {
    const { account, password } = req.body;

    const handler = fastify.diContainer.resolve<LoginHandler>("loginHandler");

    const result = await handler({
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
  });
};
