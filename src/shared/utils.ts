import { v7 } from "uuid";

export const uuid = () => {
  return v7();
};

export const utcNow = () => {
  return new Date().toISOString();
};
