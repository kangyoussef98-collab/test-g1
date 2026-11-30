import { describe, expect, it } from "vitest";
import { createUser } from "../src/user";

describe("user function", () => {
  it("should return a user with the right shape", () => {
    const newUser = createUser({
      avatar: "somepic.jpg",
      email: "email@example.com",
      name: "user name here",
    });
    expect(newUser).toMatchObject({
      name: "userOne",
      email: "alice@example.com",
      avatar: "pic.jpeg",
    });
  });
});
