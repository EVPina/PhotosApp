"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaUserRepository = void 0;
const class_transformer_1 = require("class-transformer");
const user_dto_1 = require("../../application/dtos/user.dto");
const prismaClient_1 = __importDefault(require("../database/prismaClient"));
class PrismaUserRepository {
    async findUserById(id) {
        const user = await prismaClient_1.default.user.findUnique({ where: { id } });
        return user ? (0, class_transformer_1.plainToInstance)(user_dto_1.UserDto, user) : null;
    }
    async findByEmail(email) {
        const prismaUser = await prismaClient_1.default.user.findUnique({ where: { email } });
        return prismaUser ? (0, class_transformer_1.plainToInstance)(user_dto_1.UserDto, prismaUser) : null;
    }
    async create(userData) {
        const nuevo_user = await prismaClient_1.default.user.create({ data: userData });
        return (0, class_transformer_1.plainToInstance)(user_dto_1.UserDto, nuevo_user);
    }
    update(userData) {
        throw new Error("Method not implemented.");
    }
}
exports.PrismaUserRepository = PrismaUserRepository;
//# sourceMappingURL=PrismaUserRepository.js.map