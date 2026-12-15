import { eq } from "drizzle-orm";
import type { IUserRepository } from "../application/ports.js";
import { users } from "../../../../db/schema.js";
import type { DbClient } from "../../../drizzle/client.ts";
import { makeUserEntity, type User } from "../domain/user.domain.js";

export const makeUserRepository = (deps: { db: DbClient }): IUserRepository => {
  const { db } = deps;

  return {
    createUser: async (user: User) => {
      const entity = user.value();

      await db.insert(users).values({
        id: entity.id,
        account: entity.account,
        password: entity.password,
        username: entity.username,
        createdAt: new Date(entity.createdAt),
        updatedAt: new Date(entity.updatedAt),
      });
      return user;
    },
    findUser: async (account) => {
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.account, account))
        .limit(1);

      if (!user) return null;

      return makeUserEntity({
        id: user.id,
        account: user.account,
        password: user.password,
        username: user.username,
        createdAt: user.createdAt.toISOString(),
        updatedAt: user.updatedAt.toISOString(),
      });
    },
  };
};
