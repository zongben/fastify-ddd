import { assert, beforeEach, describe, expect, test, vi } from "vitest";
import type { User } from "../../../../src/modules/api/user/domain/user.domain.ts";
import { matchResult } from "../../../../src/shared/result.js";
import type { ICryptService } from "../../../../src/modules/api/ports.ts";
import type { IUserRepository } from "../../../../src/modules/api/user/application/ports.ts";
import { ERROR_CODES } from "../../../../src/modules/api/user/application/error.code.js";
import {
  makeRegisterHandler,
  type RegisterCommand,
} from "../../../../src/modules/api/user/application/register.handler.js";

let mockUserRepository: IUserRepository;
let mockCryptService: ICryptService;

describe("RegisterHandler", () => {
  beforeEach(() => {
    mockUserRepository = {} as IUserRepository;
    mockCryptService = {} as ICryptService;
  });

  test("When user is exists", async () => {
    mockUserRepository.findUser = vi.fn().mockResolvedValue({} as User);

    const handler = makeRegisterHandler({
      userRepository: mockUserRepository,
      cryptService: mockCryptService,
    });
    const result = await handler({} as RegisterCommand);

    matchResult(result, {
      ok: () => {
        assert.fail("Should not success");
      },
      err: {
        [ERROR_CODES.ACCOUNT_IS_USED]: (e) => {
          expect(e).toEqual(ERROR_CODES.ACCOUNT_IS_USED);
        },
      },
    });
  });

  test("Success", async () => {
    mockUserRepository.findUser = vi.fn().mockResolvedValue(null);
    mockUserRepository.createUser = vi.fn();
    mockCryptService.hash = vi.fn().mockResolvedValue("hashedPwd");

    const handler = makeRegisterHandler({
      userRepository: mockUserRepository,
      cryptService: mockCryptService,
    });
    const result = await handler({
      account: "account",
      username: "username",
      password: "password",
    } as RegisterCommand);

    matchResult(result, {
      ok: (v) => {
        assert.ok(v);
      },
      err: {
        [ERROR_CODES.ACCOUNT_IS_USED]: () => {
          assert.fail("Should not reach ACCOUNT_IS_USED");
        },
      },
    });
  });
});
