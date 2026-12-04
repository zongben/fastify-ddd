import { describe, expect, test } from "vitest";
import { uuid } from "../../../shared/utils.js";
import { User } from "./user.domain.js";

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
