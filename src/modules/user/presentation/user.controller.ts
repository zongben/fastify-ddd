import { OkResponse } from "../../../shared/responses.js";
import { matchResult } from "../../../shared/result.js";
import {
  FastifyReplyTypeBox,
  FastifyRequestTypeBox,
} from "../../../shared/types.js";
import { UserUseCases } from "../application/index.js";
import { errResponse } from "./schemas/err.responses.js";
import { RegisterSchema } from "./schemas/register.js";

export const makeUserController = (deps: { userUseCases: UserUseCases }) => {
  const { userUseCases } = deps;

  return {
    register: async (
      req: FastifyRequestTypeBox<typeof RegisterSchema>,
      reply: FastifyReplyTypeBox<typeof RegisterSchema>,
    ) => {
      const { account, password, username } = req.body;

      const result = await userUseCases.register({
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
    },
  };
};

export type UserController = ReturnType<typeof makeUserController>;
