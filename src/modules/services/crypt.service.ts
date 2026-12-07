import bcrypt from "bcrypt";
import type { ICryptService } from "../api/ports.ts";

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
