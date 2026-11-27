import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGE } from "../src/assets/error-msg";

describe("test for sayHello function with different values", () => {
    it("should return 'Hello BOB' when called with 'bob' as an argument", () => { 
        const r = sayHello("bob")
        expect(r).toBe("Hello BOB")
    });

    it("should return an error if called with a boolean value", () => {
        expect(() => sayHello(true)).toThrow(ERROR_MESSAGE.stringErr
        );
    });

});
