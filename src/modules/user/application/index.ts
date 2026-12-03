import { ICryptService } from "../../../services/crypt.service.js";
import { IUserRepository } from "../ports/user.port.js";
import { makeRegisterHandler } from "./register.handler.js";

export const makeUserUseCases = (deps: {
  cryptService: ICryptService;
  userRepository: IUserRepository;
}) => {
  return {
    register: makeRegisterHandler(deps),
  };
};

export type UserUseCases = ReturnType<typeof makeUserUseCases>;
