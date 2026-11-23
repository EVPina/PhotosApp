"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application_LoginUser = void 0;
class Application_LoginUser {
    prismauserRepository;
    hashService;
    tokenService;
    constructor(prismauserRepository, hashService, tokenService) {
        this.prismauserRepository = prismauserRepository;
        this.hashService = hashService;
        this.tokenService = tokenService;
    }
    async execute({ email, password }) {
        const user = await this.prismauserRepository.findByEmail(email);
        if (!user) {
            throw new Error("Usuario no encontrado");
        }
        const isMatch = await this.hashService.ComparePassword(password, user.passwordHash);
        if (!isMatch) {
            throw new Error("Contraseña incorrecta");
        }
        const token = await this.tokenService.generateToken({ userId: user.id });
        const refreshToken = await this.tokenService.refreshToken({ userId: user.id });
        return { user: { id: user.id, email: user.email }, token, refreshToken };
    }
}
exports.Application_LoginUser = Application_LoginUser;
//# sourceMappingURL=Application_LoginUser.js.map