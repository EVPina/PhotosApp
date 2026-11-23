interface UserProps {
    id: string;
    email: string;
    name?: string;
    passwordHash: string;
    createdAt: Date;
    updatedAt?: Date;
}
export declare class User {
    readonly id: string;
    readonly email: string;
    readonly name?: string;
    readonly passwordHash: string;
    readonly createdAt: Date;
    readonly updatedAt?: Date;
    constructor(props: UserProps);
    CanCreateAlbum(currentAlbumCount: number): boolean;
}
export {};
