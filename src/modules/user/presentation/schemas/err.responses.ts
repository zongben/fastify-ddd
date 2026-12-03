import { FastifyReply } from "fastify";
import { ERROR_CODES } from "../../application/error.code.js";

export const errResponse = (reply: FastifyReply) => ({
  [ERROR_CODES.ACCOUNT_IS_USED]: (e: string, meta?: unknown) =>
    reply.Conflict({
      code: e,
      meta,
      message: "account is used",
    }),
});
