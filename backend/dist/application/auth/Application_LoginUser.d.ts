import { PrismaUserRepository } from "../../infrastructure/repositories/PrismaUserRepository";
import { BcryptHashService } from "../../infrastructure/services/BcryptHashService";
import { ITokenService } from "../ports/ITokenService";
export declare class Application_LoginUser {
    private prismauserRepository;
    private hashService;
    private tokenService;
    constructor(prismauserRepository: PrismaUserRepository, hashService: BcryptHashService, tokenService: ITokenService);
    execute({ email, password }: {
        email: string;
        password: string;
    }): Promise<{
        user: {
            id: string;
            email: string;
        };
        token: String;
        refreshToken: String;
    }>;
}
