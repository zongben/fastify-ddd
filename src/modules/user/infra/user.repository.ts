import { User } from "../domain/user.domain.js";
import type { DbClient } from "../../shared/drizzle/client.js";
import { users } from "../../../db/schema.js";
import { eq } from "drizzle-orm";
import type { IUserRepository } from "../application/ports.js";

export const makeUserRepository = (deps: { db: DbClient }): IUserRepository => {
  const { db } = deps;

  return {
    createUser: async (user: User) => {
      await db.insert(users).values({
        id: user.id,
        account: user.account,
        password: user.hashedPwd,
        username: user.username,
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

      return new User({
        id: user.id,
        account: user.account,
        hashedPwd: user.password,
        username: user.username,
      });
    },
  };
};
