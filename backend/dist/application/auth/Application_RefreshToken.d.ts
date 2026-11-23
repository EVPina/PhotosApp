import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { ITokenService } from '../ports/ITokenService';
export declare class Application_RefreshToken {
    private tokenService;
    private userRepository;
    constructor(tokenService: ITokenService, userRepository: IUserRepository);
    execute(refreshToken: string): Promise<{
        accessToken: String;
    }>;
}
