import { describe, expect, it } from "vitest";
import { createUser } from "../src/user";
import { ERROR_MESSAGES } from "../src/assets/error-msg";

describe("user function", () => {
  it("should return a user with the right shape", () => {
    const newUser = createUser({
      avatar: "somepic.jpg",
      email: "email@example.com",
      name: "userOne",
    });
    expect(newUser).toMatchObject({
      avatar: "somepic.jpg",
      email: "email@example.com",
      name: "userOne",
    });
  });

  it("should throw an error if the email is undefined", () => {
    expect(() => createUser({
      avatar: "somepic.jpg",
      email: undefined,
      name: "userOne",
    })).toThrow(ERROR_MESSAGES.emailError);
  });
});
