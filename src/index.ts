import { ERROR_MESSAGES } from "./assets/error-msg";

export function sayHello(name: string): string {
    if(typeof name !== "string"){
      throw new Error(ERROR_MESSAGES.stringError);
    }
    return `Hello ${name.toUpperCase()}`;
}
