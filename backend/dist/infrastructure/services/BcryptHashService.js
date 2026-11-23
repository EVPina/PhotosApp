"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BcryptHashService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class BcryptHashService {
    HashPassword(password) {
        return bcryptjs_1.default.hash(password, 10);
    }
    ComparePassword(password, hashedPassword) {
        return bcryptjs_1.default.compare(password, hashedPassword);
    }
}
exports.BcryptHashService = BcryptHashService;
//# sourceMappingURL=BcryptHashService.js.map