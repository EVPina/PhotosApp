import { AplicationRegisterUser } from "../../application/auth/Application_RegisterUser";
import { Application_LoginUser } from "../../application/auth/Application_LoginUser";
import { Request, Response, NextFunction } from 'express';
import { Application_RefreshToken } from "../../application/auth/Application_RefreshToken";
export declare class AuthController {
    private registerUser;
    private loginUser;
    private jwttokenService;
    constructor(registerUser: AplicationRegisterUser, loginUser: Application_LoginUser, jwttokenService: Application_RefreshToken);
    register(req: Request, res: Response, next: NextFunction): Promise<void>;
    login(req: Request, res: Response, next: NextFunction): Promise<void>;
    refresh(req: Request, res: Response, next: NextFunction): Promise<void>;
    /**
     * POST /api/auth/logout
     */
    logout(_req: Request, res: Response): Promise<void>;
}
