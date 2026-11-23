export declare class UserDto {
    id: string;
    email: string;
    passwordHash: string;
    name?: string | null;
    createdAt: Date;
    updatedAt?: Date | null;
}
export declare class CreateUserDto {
    email: string;
    name: string;
    passwordHash: string;
}
