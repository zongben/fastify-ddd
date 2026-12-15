import { describe, expect, test } from "vitest";
import { uuid } from "../../../../src/shared/utils.js";
import { makeUserEntity } from "../../../../src/modules/api/user/domain/user.domain.js";

describe("User domain", () => {
  test("ChangeUserName", async () => {
    const mockUser = makeUserEntity({
      id: uuid(),
      account: "account",
      password: "hashedPwd",
      username: "username",
    });
    const newUser = mockUser.changeUserName("newUsername");
    expect(newUser.value().username).toEqual("newUsername");
  });
});
