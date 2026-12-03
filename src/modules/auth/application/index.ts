import { ICryptService } from "../../../services/crypt.service.js";
import { IJwtService } from "../../../services/jwt.service.js";
import { IAuthRepository } from "../ports/auth.port.js";
import { makeLoginHandler } from "./login.handler.js";

export const makeAuthUseCases = (deps: {
  jwtService: IJwtService;
  cryptService: ICryptService;
  authRepository: IAuthRepository;
}) => {
  return {
    login: makeLoginHandler(deps),
  };
};

export type AuthUseCases = ReturnType<typeof makeAuthUseCases>;
