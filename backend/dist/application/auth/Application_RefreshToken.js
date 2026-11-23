"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application_RefreshToken = void 0;
class Application_RefreshToken {
    tokenService;
    userRepository;
    constructor(tokenService, userRepository) {
        this.tokenService = tokenService;
        this.userRepository = userRepository;
    }
    async execute(refreshToken) {
        // 1. Verificar el refresh token y extraer userId
        const payload = this.tokenService.verifyRefreshToken(refreshToken);
        // 2. Buscar al usuario en la base de datos
        const user = await this.userRepository.findUserById(payload.userId);
        if (!user) {
            throw new Error('User not found');
        }
        // 3. Generar un nuevo access token
        const accessToken = this.tokenService.generateToken({ userId: user.id });
        return { accessToken };
    }
}
exports.Application_RefreshToken = Application_RefreshToken;
//# sourceMappingURL=Application_RefreshToken.js.map