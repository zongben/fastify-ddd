import Type from "typebox";
import { AuthSchema } from "./index.js";
import { ERROR_CODES } from "../../application/error.code.js";
import { makeErrSchema, makeOkSchema } from "../../../../shared/responses.js";

const body = Type.Object({
  account: Type.String({
    minLength: 1,
  }),
  password: Type.String({
    minLength: 1,
  }),
});

const reply = Type.Object({
  token: Type.String(),
});

export const LoginSchema = {
  ...AuthSchema,
  description: "Login",
  body,
  response: {
    200: makeOkSchema(reply),
    401: makeErrSchema([ERROR_CODES.LOGIN_FAILED]),
  },
};
