import { describe, expect, test } from "vitest";
import { User } from "../../../../src/modules/api/user/domain/user.domain.js";
import { uuid } from "../../../../src/shared/utils.js";

describe("User domain", () => {
  test("ChangeUserName", async () => {
    const mockUser = new User({
      id: uuid(),
      account: "account",
      hashedPwd: "hashedPwd",
      username: "username",
    });
    const newUser = mockUser.changeUserName("newUsername");
    expect(newUser.username).toEqual("newUsername");
  });
});
