import Type from "typebox";
import { makeErrSchema, makeOkSchema } from "../../../../shared/responses.js";
import { UserSchema } from "./index.js";
import { ERROR_CODES } from "../../application/error.code.js";

const body = Type.Object({
  account: Type.String({
    minLength: 1,
  }),
  password: Type.String({
    minLength: 1,
  }),
  username: Type.String({
    minLength: 1,
  }),
});

const reply = Type.Object({
  id: Type.String(),
  account: Type.String(),
});

export const RegisterSchema = {
  ...UserSchema,
  description: "Register a new user",
  body,
  response: {
    200: makeOkSchema(reply),
    409: makeErrSchema([ERROR_CODES.ACCOUNT_IS_USED]),
  },
};
