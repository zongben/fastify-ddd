import type { User } from "../domain/user.domain.js";

export interface IUserRepository {
  createUser(user: User): Promise<User>;
  findUser(account: string): Promise<User | null>;
}
