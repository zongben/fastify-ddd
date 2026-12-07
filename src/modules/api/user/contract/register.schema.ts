import Type from "typebox";
import { UserSchema } from "./index.js";
import { ERROR_CODES } from "../application/error.code.js";
import { makeOkSchema, makeErrSchema } from "../../../../shared/responses.js";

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
    201: makeOkSchema(reply),
    409: makeErrSchema([ERROR_CODES.ACCOUNT_IS_USED]),
  },
};
