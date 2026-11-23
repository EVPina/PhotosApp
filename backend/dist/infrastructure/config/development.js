"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Config_Development = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
class Config_Development {
    port;
    jwtSecret;
    jwtExpiresIn;
    jwtRefreshSecret;
    jwtRefreshExpiresIn;
    cloudinary;
    corsOrigin;
    isProduction;
    constructor() {
        this.port = parseInt(process.env.PORT || '3001', 10);
        this.jwtSecret = process.env.JWT_SECRET || 'secret';
        this.jwtExpiresIn = (process.env.JWT_EXPIRES_IN || '15m');
        this.jwtRefreshSecret = process.env.JWT_REFRESH_SECRET || 'secret';
        this.jwtRefreshExpiresIn = (process.env.JWT_REFRESH_EXPIRES_IN || '7m');
        this.cloudinary = {
            cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME || 'ads',
            cloudinaryApiKey: process.env.CLOUDINARY_API_KEY || 'key',
            cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET || 'secret',
            cloudinaryFolder: process.env.CLOUDINARY_FOLDER || 'PhotoApp',
        };
        this.corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173';
        this.isProduction = false;
    }
}
exports.Config_Development = Config_Development;
exports.default = new Config_Development();
//# sourceMappingURL=development.js.map