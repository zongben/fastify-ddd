import { utcNow } from "../../../../shared/utils.js";

export interface UserProps {
  id: string;
  account: string;
  password: string;
  username: string;
  createdAt?: string;
  updatedAt?: string;
}

export const makeUserEntity = (props: UserProps) => {
  const now = utcNow();

  const entity = {
    ...props,
    createdAt: props.createdAt ?? now,
    updatedAt: props.updatedAt ?? now,
  };

  return {
    value: () => entity,
    changeUserName: (username: string) => {
      return makeUserEntity({
        ...props,
        username,
        updatedAt: utcNow(),
      });
    },
  };
};

export type User = ReturnType<typeof makeUserEntity>;
