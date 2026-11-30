import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-msg";

//describe("test for sayHello function with different values", () => {
//    it("should return 'Hello BOB' when called with 'bob' as an argument", () => { 
//        const r = sayHello("bob")
//        expect(r).toBe("Hello BOB")
//    });

//    it("should return an error if called with a boolean value", () => {
//        expect(() => sayHello(true)).toThrow(ERROR_MESSAGE.stringErr
//        );
//    });
//});

describe("Hello to BOB", () => {
    it("returns 'Hello, Bob', when sayHello is called with 'Bob'", () => {
        const result = sayHello("Bob");
        expect(result).toBe("Hello BOB");
    });


    it.each([
        [12, "a number"],
        [true, "a boolean"],
        [null, "null was passed"],
        [{name: "bob"}, "an object"],
        [["bob", "mary"], "an array"],
    ])("throws an error when %s is passed", (input: unknown, description: string) => {
        expect(() => sayHello(input as string)).toThrow(ERROR_MESSAGES.stringError);
    });

});
