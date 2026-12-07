import Type from "typebox";
import { ERROR_CODES } from "../application/error.code.js";
import { UserSchema } from "./index.js";
import { makeOkSchema, makeErrSchema } from "../../../../shared/responses.js";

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
  ...UserSchema,
  description: "Login",
  body,
  response: {
    200: makeOkSchema(reply),
    401: makeErrSchema([ERROR_CODES.LOGIN_FAILED]),
  },
};
