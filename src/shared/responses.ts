import type { FastifySchema } from "fastify";
import type { Static, TSchema } from "@fastify/type-provider-typebox";
import type { FastifyReplyTypeBox } from "./types.js";

export interface Res {
  success: boolean;
  status: number;
}

export interface OkRes<T> extends Res {
  success: true;
  data: T;
}

export interface Err {
  code: string;
  message: string;
  meta?: unknown;
}

export interface ErrRes extends Res {
  success: false;
  err: Err;
}

export const OkResponse = <T extends FastifySchema>(
  reply: FastifyReplyTypeBox<T>,
  data: T["response"] extends { 200: infer U }
    ? U extends TSchema
      ? Static<U>["data"]
      : never
    : never,
) => {
  return reply.OK(data);
};

export const CreatedResponse = <T extends FastifySchema>(
  reply: FastifyReplyTypeBox<T>,
  data: T["response"] extends { 201: infer U }
    ? U extends TSchema
      ? Static<U>["data"]
      : never
    : never,
) => {
  return reply.Created(data);
};

export const NoContentResponse = <T extends FastifySchema>(
  reply: FastifyReplyTypeBox<T>,
) => {
  return reply.NoContent();
};
