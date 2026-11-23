import jwt from 'jsonwebtoken';
import { ITokenService } from '../../application/ports/ITokenService';
export declare class JwTokenService implements ITokenService {
    generateToken(payload: object): String;
    refreshToken(payload: object): String;
    verifyToken(token: string): string | jwt.JwtPayload;
    verifyRefreshToken(token: string): string | jwt.JwtPayload;
}
