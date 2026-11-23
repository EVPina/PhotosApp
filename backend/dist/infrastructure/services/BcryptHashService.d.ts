import { IHashService } from "../../application/ports/IHashService";
export declare class BcryptHashService implements IHashService {
    HashPassword(password: string): Promise<string>;
    ComparePassword(password: string, hashedPassword: string): Promise<boolean>;
}
