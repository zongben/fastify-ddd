import { err, ok } from "../../../shared/result.js";
import { uuid } from "../../../shared/utils.js";
import type { ICryptService } from "../../../services/crypt.service.js";
import { ERROR_CODES } from "./error.code.js";
import type { IUserRepository } from "../infra/user.repository.js";
import { User } from "../domain/user.domain.js";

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

    const user = new User({
      id: uuid(),
      account: command.account,
      hashedPwd: await cryptService.hash(command.password),
      username: command.username,
    });

    await userRepository.createUser(user);
    return ok(user);
  };
};

export type RegisterHandler = ReturnType<typeof makeRegisterHandler>;
