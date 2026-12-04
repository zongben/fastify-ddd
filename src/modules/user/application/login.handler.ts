import { err, ok } from "../../../shared/result.js";
import type { IJwtService } from "../../../services/jwt.service.js";
import type { ICryptService } from "../../../services/crypt.service.js";
import { ERROR_CODES } from "./error.code.js";
import type { IUserRepository } from "../infra/user.repository.js";

export interface LoginCommand {
  account: string;
  password: string;
}

export const makeLoginHandler = (deps: {
  jwtService: IJwtService;
  cryptService: ICryptService;
  userRepository: IUserRepository;
}) => {
  const { userRepository, jwtService, cryptService } = deps;

  return async (command: LoginCommand) => {
    const { account, password } = command;

    const user = await userRepository.findUser(account);
    if (
      user == null ||
      !(await cryptService.compare(password, user.hashedPwd))
    ) {
      return err(ERROR_CODES.LOGIN_FAILED);
    }

    const token = jwtService.sign({
      id: user.id,
      account: user.account,
    });

    return ok({ token });
  };
};

export type LoginHandler = ReturnType<typeof makeLoginHandler>;
