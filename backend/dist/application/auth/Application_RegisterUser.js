"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AplicationRegisterUser = void 0;
class AplicationRegisterUser {
    prismauserRepository;
    HashService;
    constructor(prismauserRepository, HashService) {
        this.prismauserRepository = prismauserRepository;
        this.HashService = HashService;
    }
    async execute({ email, name, password }) {
        const existingUser = await this.prismauserRepository.findByEmail(email);
        if (existingUser) {
            throw new Error("El correo ya existe");
        }
        const passwordHash = await this.HashService.HashPassword(password);
        return await this.prismauserRepository.create({ email, name, passwordHash });
    }
}
exports.AplicationRegisterUser = AplicationRegisterUser;
//# sourceMappingURL=Application_RegisterUser.js.map