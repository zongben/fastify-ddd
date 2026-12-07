import { type FastifyInstance, type FastifyReply } from "fastify";
import fp from "fastify-plugin";
import type { Err, ErrRes, OkRes } from "./responses.js";

declare module "fastify" {
  interface FastifyReply {
    OK<T>(data: T): FastifyReply;
    Created<T>(data: T): FastifyReply;
    NoContent(): FastifyReply;
    BadRequest(err: Err): FastifyReply;
    Unauthorized(err: Err): FastifyReply;
    Forbidden(err: Err): FastifyReply;
    NotFound(err: Err): FastifyReply;
    Conflict(err: Err): FastifyReply;
    Gone(err: Err): FastifyReply;
    Locked(err: Err): FastifyReply;
    InternalServerError(err: Err): FastifyReply;
  }
}

export const replyHttpPlugin = fp((instance: FastifyInstance) => {
  instance.decorateReply("OK", function <T>(this: FastifyReply, data: T) {
    return this.status(200).send({
      success: true,
      status: 200,
      data,
    } satisfies OkRes<T>);
  });

  instance.decorateReply("Created", function <T>(this: FastifyReply, data: T) {
    return this.status(201).send({
      success: true,
      status: 201,
      data,
    } satisfies OkRes<T>);
  });

  instance.decorateReply("NoContent", function (this: FastifyReply) {
    return this.status(204).send();
  });

  instance.decorateReply("BadRequest", function (this: FastifyReply, err: Err) {
    return this.status(400).send({
      success: false,
      status: 400,
      err,
    } satisfies ErrRes);
  });

  instance.decorateReply(
    "Unauthorized",
    function (this: FastifyReply, err: Err) {
      return this.status(401).send({
        success: false,
        status: 401,
        err,
      } satisfies ErrRes);
    },
  );

  instance.decorateReply("Forbidden", function (this: FastifyReply, err: Err) {
    return this.status(403).send({
      success: false,
      status: 403,
      err,
    } satisfies ErrRes);
  });

  instance.decorateReply("NotFound", function (this: FastifyReply, err: Err) {
    return this.status(404).send({
      success: false,
      status: 404,
      err,
    } satisfies ErrRes);
  });

  instance.decorateReply("Conflict", function (this: FastifyReply, err: Err) {
    return this.status(409).send({
      success: false,
      status: 409,
      err,
    } satisfies ErrRes);
  });

  instance.decorateReply("Gone", function (this: FastifyReply, err: Err) {
    return this.status(410).send({
      success: false,
      status: 410,
      err,
    } satisfies ErrRes);
  });

  instance.decorateReply("Locked", function (this: FastifyReply, err: Err) {
    return this.status(423).send({
      success: false,
      status: 423,
      err,
    } satisfies ErrRes);
  });

  instance.decorateReply(
    "InternalServerError",
    function (this: FastifyReply, err: Err) {
      return this.status(500).send({
        success: false,
        status: 500,
        err,
      } satisfies ErrRes);
    },
  );
});
