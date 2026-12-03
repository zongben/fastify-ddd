export interface IAuthRepository {
  getUserCredential(account: string): Promise<UserCredential | null>;
}

export type UserCredential = {
  id: string;
  account: string;
  hashedPwd: string;
};
