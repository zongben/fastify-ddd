import type { User } from "../domain/user.domain.js";

export interface IUserRepository {
  createUser(user: User): Promise<User>;
  findUser(account: string): Promise<User | null>;
}

export interface ICryptService {
  hash(plain: string): Promise<string>;
  compare(plain: string, hash: string): Promise<boolean>;
}

export interface IJwtService {
  sign(payload: object): string;
}
