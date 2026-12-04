import Type, { type TSchema } from "typebox";

export const makeOkSchema = <T extends TSchema>(data: T) => {
  return Type.Object({
    data,
  });
};

export const makeErrSchema = (codes: string[]) => {
  return Type.Object({
    code: Type.Union(codes.map((err) => Type.String({ default: err }))),
    meta: Type.Optional(Type.Unknown()),
    message: Type.String(),
  });
};
