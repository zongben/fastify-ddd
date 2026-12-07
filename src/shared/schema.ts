import Type, { type TSchema } from "typebox";

export const makeOkSchema = <T extends TSchema>(data: T) => {
  return Type.Object({
    success: Type.Literal(true),
    status: Type.Integer({
      minimum: 200,
      maximum: 299,
    }),
    data,
  });
};

export const makeErrSchema = (codes: string[]) => {
  return Type.Object({
    success: Type.Literal(false),
    status: Type.Integer({
      minimum: 400,
      maximum: 599,
    }),
    err: Type.Object({
      code: Type.Union(codes.map((err) => Type.String({ default: err }))),
      meta: Type.Optional(Type.Unknown()),
      message: Type.String(),
    }),
  });
};
