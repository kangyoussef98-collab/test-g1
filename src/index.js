import { ERROR_MESSAGE } from "./assets/error-msg";

export function sayHello(name) {
    if(typeof name !== "string"){
      throw new Error(ERROR_MESSAGE.stringErr);
    }
    return `Hello ${name.toUpperCase()}`;
}
