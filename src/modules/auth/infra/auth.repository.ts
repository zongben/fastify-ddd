import { usersTable } from "../../../database/schema.js";
import { DbClient } from "../../../database/drizzle.js";
import { IAuthRepository } from "../ports/auth.port.js";
import { eq } from "drizzle-orm";

export const makeAuthRepository = (deps: { db: DbClient }): IAuthRepository => {
  const { db } = deps;

  return {
    getUserCredential: async (account: string) => {
      const user = await db.query.usersTable.findFirst({
        where: eq(usersTable.account, account),
      });

      if (!user) return null;

      return {
        id: user.id,
        account: user.account,
        hashedPwd: user.password,
      };
    },
  };
};
