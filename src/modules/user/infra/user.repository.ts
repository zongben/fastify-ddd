import { makeUser, User } from "../domain/user.domain.js";
import { DbClient } from "../../../db/client.js";
import { users } from "../../../db/schema.js";
import { eq } from "drizzle-orm";

export interface IUserRepository {
  createUser(user: User): Promise<User>;
  findUser(account: string): Promise<User | null>;
}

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
      const user = await db
        .select()
        .from(users)
        .where(eq(users.account, account))
        .get();

      if (!user) return null;

      return makeUser({
        id: user.id,
        account: user.account,
        hashedPwd: user.password,
        username: user.username,
      });
    },
  };
};
