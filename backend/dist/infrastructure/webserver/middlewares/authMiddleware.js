"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const JwtTokenService_1 = require("../../services/JwtTokenService");
const jsonwebtoken_1 = require("jsonwebtoken");
// Instanciar el servicio de tokens (o importar la instancia si ya existe)
const tokenService = new JwtTokenService_1.JwTokenService();
function authMiddleware(req, res, next) {
    // Obtener access token de la cookie (o del header Authorization como fallback)
    const token = req.cookies?.accessToken;
    if (!token) {
        res.status(401).json({ message: 'No token provided' });
        return;
    }
    try {
        // Verificar el token y extraer payload
        const payload = tokenService.verifyToken(token);
        // Agregar userId al request para uso posterior
        req.userId = payload.userId;
        next();
    }
    catch (error) {
        if (error instanceof jsonwebtoken_1.TokenExpiredError) {
            res.status(401).json({ message: 'Token expired' });
            return;
        }
        res.status(401).json({ message: 'Invalid token' });
        return;
    }
}
//# sourceMappingURL=authMiddleware.js.map