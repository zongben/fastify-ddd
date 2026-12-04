import { beforeEach, describe, expect, test, vi, assert } from "vitest";
import { ERROR_CODES } from "../../../../src/modules/user/application/error.code.js";
import {
  makeLoginHandler,
  type LoginCommand,
} from "../../../../src/modules/user/application/login.handler.js";
import { User } from "../../../../src/modules/user/domain/user.domain.js";
import type { IUserRepository } from "../../../../src/modules/user/infra/user.repository.js";
import type { IJwtService } from "../../../../src/services/jwt.service.js";
import { matchResult } from "../../../../src/shared/result.js";
import { ICryptService } from "../../../../src/services/crypt.service.js";

let mockUserRepository: IUserRepository;
let mockJwtokenService: IJwtService;
let mockCryptService: ICryptService;

describe("LoginHandler", () => {
  beforeEach(() => {
    mockUserRepository = {} as IUserRepository;
    mockJwtokenService = {} as IJwtService;
    mockCryptService = {} as ICryptService;
  });

  test("When user not found", async () => {
    mockUserRepository.findUser = vi.fn().mockResolvedValue(null);

    const handler = makeLoginHandler({
      userRepository: mockUserRepository,
      jwtService: mockJwtokenService,
      cryptService: mockCryptService,
    });
    const result = await handler({} as LoginCommand);

    matchResult(result, {
      ok: () => {
        assert.fail("Should not success");
      },
      err: {
        [ERROR_CODES.LOGIN_FAILED]: (e) => {
          expect(e).toEqual(ERROR_CODES.LOGIN_FAILED);
        },
      },
    });
  });

  test("When password is wrong", async () => {
    mockUserRepository.findUser = vi.fn().mockResolvedValue({} as User);
    mockCryptService.compare = vi.fn().mockResolvedValue(false);

    const handler = makeLoginHandler({
      userRepository: mockUserRepository,
      jwtService: mockJwtokenService,
      cryptService: mockCryptService,
    });
    const result = await handler({} as LoginCommand);

    matchResult(result, {
      ok: () => {
        assert.fail("Should not success");
      },
      err: {
        [ERROR_CODES.LOGIN_FAILED]: (e) => {
          expect(e).toEqual(ERROR_CODES.LOGIN_FAILED);
        },
      },
    });
  });

  test("Success", async () => {
    const mockUser = new User({
      id: "",
      account: "",
      hashedPwd: "",
      username: "",
    });
    mockUserRepository.findUser = vi.fn().mockResolvedValue(mockUser);
    mockJwtokenService.sign = vi.fn(() => "token");
    mockCryptService.compare = vi.fn().mockResolvedValue(true);

    const handler = makeLoginHandler({
      userRepository: mockUserRepository,
      jwtService: mockJwtokenService,
      cryptService: mockCryptService,
    });
    const result = await handler({} as LoginCommand);

    matchResult(result, {
      ok: (v) => {
        expect(v).toEqual({ token: "token" });
      },
      err: {
        [ERROR_CODES.LOGIN_FAILED]: () => {
          assert.fail("Should not reach LOGIN_FAILED");
        },
      },
    });
  });
});
