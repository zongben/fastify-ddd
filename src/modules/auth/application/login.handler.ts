import { err, ok } from "../../../shared/result.js";
import { ERROR_CODES } from "./error.code.js";
import { IJwtService } from "../../../services/jwt.service.js";
import { ICryptService } from "../../../services/crypt.service.js";
import { IAuthRepository } from "../ports/auth.port.js";

export type LoginCommand = {
  account: string;
  password: string;
};

export const makeLoginHandler = (deps: {
  jwtService: IJwtService;
  cryptService: ICryptService;
  authRepository: IAuthRepository;
}) => {
  const { authRepository, jwtService, cryptService } = deps;

  return async (command: LoginCommand) => {
    const { account, password } = command;

    const user = await authRepository.getUserCredential(account);
    if (
      user == null ||
      !(await cryptService.compare(password, user.hashedPwd))
    ) {
      return err(ERROR_CODES.LOGIN_FAILED);
    }

    var token = jwtService.sign({
      id: user.id,
      account: user.account,
    });

    return ok({ token });
  };
};
