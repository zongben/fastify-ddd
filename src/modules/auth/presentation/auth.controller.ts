import { LoginSchema } from "./schemas/login.js";
import { matchResult } from "../../../shared/result.js";
import {
  FastifyReplyTypeBox,
  FastifyRequestTypeBox,
} from "../../../shared/types.js";
import { OkResponse } from "../../../shared/responses.js";
import { errResponse } from "./schemas/err.responses.js";
import { AuthUseCases } from "../application/index.js";

export const makeAuthController = (deps: { authUseCases: AuthUseCases }) => {
  const { authUseCases } = deps;

  return {
    login: async (
      req: FastifyRequestTypeBox<typeof LoginSchema>,
      reply: FastifyReplyTypeBox<typeof LoginSchema>,
    ) => {
      const { account, password } = req.body;

      const result = await authUseCases.login({
        account,
        password,
      });
      matchResult(result, {
        ok: (v) => {
          OkResponse(reply, {
            token: v.token,
          });
        },
        err: errResponse(reply),
      });
    },
  };
};

export type AuthController = ReturnType<typeof makeAuthController>;
