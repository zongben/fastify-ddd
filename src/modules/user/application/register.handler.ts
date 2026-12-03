import { makeUser } from "../../user/domain/user.domain.js";
import { err, ok } from "../../../shared/result.js";
import { uuid } from "../../../shared/utils.js";
import { IUserRepository } from "../../user/ports/user.port.js";
import { ICryptService } from "../../../services/crypt.service.js";
import { ERROR_CODES } from "./error.code.js";

export type RegisterCommand = {
  account: string;
  password: string;
  username: string;
};

export type RegisterError = ERROR_CODES.ACCOUNT_IS_USED;

export const makeRegisterHandler = (deps: {
  userRepository: IUserRepository;
  cryptService: ICryptService;
}) => {
  const { userRepository, cryptService } = deps;

  return async (command: RegisterCommand) => {
    const isUserExists = await userRepository.getUserByAccount(command.account);

    if (isUserExists) {
      return err(ERROR_CODES.ACCOUNT_IS_USED);
    }

    const user = makeUser({
      id: uuid(),
      account: command.account,
      hashedPwd: await cryptService.hash(command.password),
      username: command.username,
    });
    await userRepository.createUser(user);

    return ok(user);
  };
};
