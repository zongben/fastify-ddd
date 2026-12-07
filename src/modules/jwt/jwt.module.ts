import fp from "fastify-plugin";
import jwt, { type FastifyJwtNamespace } from "@fastify/jwt";
import { asValue } from "awilix";

type JwtNamespace = "jwt" | "test";

declare module "fastify" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface FastifyRequest extends FastifyJwtNamespace<{
    jwtDecode: `${JwtNamespace}Decode`;
    jwtSign: `${JwtNamespace}Sign`;
    jwtVerify: `${JwtNamespace}Verify`;
  }> {}
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    namespaces: JwtNamespace;
  }
}

interface JwtOptions {
  namespace: JwtNamespace;
  secret: string;
  expiresIn: string;
}

export const jwtModule = fp<JwtOptions>(async (fastify, options) => {
  await fastify.register(jwt, {
    secret: options.secret,
    sign: {
      expiresIn: options.expiresIn,
    },
    namespace: options.namespace,
    jwtDecode: `${options.namespace}Decode`,
    jwtSign: `${options.namespace}Sign`,
    jwtVerify: `${options.namespace}Verify`,
  });

  fastify.diContainer.register({
    [options.namespace]: asValue(fastify.jwt[options.namespace]),
  });
});
