"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
class AuthController {
    registerUser;
    loginUser;
    jwttokenService;
    constructor(registerUser, loginUser, jwttokenService) {
        this.registerUser = registerUser;
        this.loginUser = loginUser;
        this.jwttokenService = jwttokenService;
    }
    async register(req, res, next) {
        try {
            const { email, name, password } = req.body;
            const user = await this.registerUser.execute({ email, name, password });
            // Devolvemos solo datos seguros (sin passwordHash)
            const userResponse = {
                id: user.id,
                email: user.email,
                name: user.name,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt,
            };
            res.status(201).json({ user: userResponse });
        }
        catch (error) {
            next(error);
        }
    }
    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const { user, token, refreshToken } = await this.loginUser.execute({ email, password });
            res.cookie('accessToken', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 15 * 60 * 1000 });
            res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/api/auth/refresh', maxAge: 7 * 24 * 60 * 60 * 1000 });
            res.status(200).json({ user: { id: user.id, email: user.email } });
        }
        catch (error) {
            next(error);
        }
    }
    async refresh(req, res, next) {
        try {
            const token = req.cookies?.refreshToken;
            if (!token) {
                res.status(401).json({ message: 'No refresh token provided' });
                return;
            }
            const { accessToken } = await this.jwttokenService.execute(token);
            res.cookie('accessToken', accessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 15 * 60 * 1000,
            });
            res.json({ message: 'Token refreshed successfully' });
        }
        catch (error) {
            next(error);
        }
    }
    /**
     * POST /api/auth/logout
     */
    async logout(_req, res) {
        res.clearCookie('accessToken');
        res.clearCookie('refreshToken', { path: '/api/auth/refresh' });
        res.json({ message: 'Logged out successfully' });
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=AuthController.js.map