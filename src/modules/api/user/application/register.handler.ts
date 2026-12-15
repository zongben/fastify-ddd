import { ERROR_CODES } from "./error.code.js";
import type { ICryptService, IUserRepository } from "./ports.js";
import { err, ok } from "../../../../shared/result.js";
import { uuid } from "../../../../shared/utils.js";
import { makeUserEntity } from "../domain/user.domain.js";

export interface RegisterCommand {
  account: string;
  password: string;
  username: string;
}

export const makeRegisterHandler = (deps: {
  userRepository: IUserRepository;
  cryptService: ICryptService;
}) => {
  const { userRepository, cryptService } = deps;

  return async (command: RegisterCommand) => {
    const isUserExists = await userRepository.findUser(command.account);

    if (isUserExists) {
      return err(ERROR_CODES.ACCOUNT_IS_USED);
    }

    const user = makeUserEntity({
      id: uuid(),
      account: command.account,
      password: await cryptService.hash(command.password),
      username: command.username,
    });

    await userRepository.createUser(user);
    return ok(user.value());
  };
};

export type RegisterHandler = ReturnType<typeof makeRegisterHandler>;
