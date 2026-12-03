import bcrypt from "bcrypt";

export interface ICryptService {
  hash(plain: string): Promise<string>;
  compare(plain: string, hash: string): Promise<boolean>;
}

export const makeCryptService = (): ICryptService => {
  return {
    hash: async (plain: string) => {
      return await bcrypt.hash(plain, 10);
    },
    compare: async (plain: string, hash: string) => {
      return await bcrypt.compare(plain, hash);
    },
  };
};
