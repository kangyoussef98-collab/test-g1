type User = {
    avatar: string;
    email: string;
    name: string;
}

export function createUser(input:any): User {
    const createdUser = {
        avatar: input.avatar,
        email: input.email,
        name: input.name
    };
    return createdUser;
}