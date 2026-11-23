"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwTokenService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const development_1 = __importDefault(require("../config/development"));
class JwTokenService {
    generateToken(payload) {
        return jsonwebtoken_1.default.sign(payload, development_1.default.jwtSecret, { expiresIn: development_1.default.jwtExpiresIn });
    }
    refreshToken(payload) {
        return jsonwebtoken_1.default.sign(payload, development_1.default.jwtRefreshSecret, { expiresIn: development_1.default.jwtRefreshExpiresIn });
    }
    verifyToken(token) {
        return jsonwebtoken_1.default.verify(token, development_1.default.jwtSecret);
    }
    verifyRefreshToken(token) {
        return jsonwebtoken_1.default.verify(token, development_1.default.jwtRefreshSecret);
    }
}
exports.JwTokenService = JwTokenService;
//# sourceMappingURL=JwtTokenService.js.map