import { PrismaUserRepository } from "../../infrastructure/repositories/PrismaUserRepository";
import { IHashService } from "../ports/IHashService";
export declare class AplicationRegisterUser {
    private prismauserRepository;
    private HashService;
    constructor(prismauserRepository: PrismaUserRepository, HashService: IHashService);
    execute({ email, name, password }: {
        email: string;
        name: string;
        password: string;
    }): Promise<import("../dtos/user.dto").UserDto>;
}
