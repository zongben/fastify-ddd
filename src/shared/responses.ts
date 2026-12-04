import type { FastifySchema } from "fastify";
import type { Static, TSchema } from "@fastify/type-provider-typebox";
import type { FastifyReplyTypeBox } from "./types.js";

export interface OK<T> {
  data: T;
}

export interface Err {
  code: string;
  meta?: unknown;
  message: string;
}

export const OkResponse = <T extends FastifySchema>(
  reply: FastifyReplyTypeBox<T>,
  data: T["response"] extends { 200: infer U }
    ? U extends TSchema
      ? Static<U>["data"]
      : never
    : never,
) => {
  return reply.OK({ data });
};

export const CreatedResponse = <T extends FastifySchema>(
  reply: FastifyReplyTypeBox<T>,
  data: T["response"] extends { 201: infer U }
    ? U extends TSchema
      ? Static<U>["data"]
      : never
    : never,
) => {
  return reply.Created({ data });
};

export const NoContentResponse = <T extends FastifySchema>(
  reply: FastifyReplyTypeBox<T>,
) => {
  return reply.NoContent();
};
