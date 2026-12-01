import { ERROR_MESSAGES } from "./assets/error-msg";

type User = {
    avatar: string;
    email: string;
    name: string;
}


const checkEmail = (inputEmail: unknown): inputEmail is string => {
    return typeof inputEmail === "string"
        && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputEmail);
}

export function createUser(input: unknown): User {
    if (typeof input !== "object" || input === null) {
        throw Error(ERROR_MESSAGES.emailError);
    }

    const userInput = input as {
        avatar?: string;
        email?: unknown;
        name?: string;
    };

    if (!checkEmail(userInput.email)) {
        throw Error(ERROR_MESSAGES.emailError);
    }

    return {
        avatar: userInput.avatar ?? "",
        email: userInput.email,
        name: userInput.name ?? ""
    };
}