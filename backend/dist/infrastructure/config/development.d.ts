import jwt from 'jsonwebtoken';
import { AppConfig, CloudinaryConfig } from './types';
export declare class Config_Development implements AppConfig {
    readonly port: number;
    readonly jwtSecret: string;
    readonly jwtExpiresIn: jwt.SignOptions['expiresIn'];
    readonly jwtRefreshSecret: string;
    readonly jwtRefreshExpiresIn: jwt.SignOptions['expiresIn'];
    readonly cloudinary: CloudinaryConfig;
    readonly corsOrigin: string;
    readonly isProduction: boolean;
    constructor();
}
declare const _default: Config_Development;
export default _default;
