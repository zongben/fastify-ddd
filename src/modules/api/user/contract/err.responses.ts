import type { FastifyReply } from "fastify";
import { ERROR_CODES } from "../application/error.code.js";

export const errResponse = (reply: FastifyReply) => ({
  [ERROR_CODES.ACCOUNT_IS_USED]: (code: string, meta?: unknown) =>
    reply.Conflict({
      code,
      meta,
      message: "account is used",
    }),
  [ERROR_CODES.LOGIN_FAILED]: (code: string, meta?: unknown) =>
    reply.Unauthorized({
      code,
      meta,
      message: "account or password is wrong",
    }),
});
