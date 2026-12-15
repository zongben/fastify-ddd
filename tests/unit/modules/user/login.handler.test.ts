import { beforeEach, describe, expect, test, vi, assert } from "vitest";
import { matchResult } from "../../../../src/shared/result.js";
import type {
  ICryptService,
  IJwtService,
  IUserRepository,
} from "../../../../src/modules/api/user/application/ports.ts";
import { ERROR_CODES } from "../../../../src/modules/api/user/application/error.code.js";
import {
  makeLoginHandler,
  type LoginCommand,
} from "../../../../src/modules/api/user/application/login.handler.js";
import {
  makeUserEntity,
  type User,
} from "../../../../src/modules/api/user/domain/user.domain.js";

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
    mockUserRepository.findUser = vi.fn().mockResolvedValue(
      makeUserEntity({
        id: "",
        account: "",
        password: "",
        username: "",
      }),
    );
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
    const mockUser = makeUserEntity({
      id: "",
      account: "",
      password: "",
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
