"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CloudinaryStorageService = void 0;
const development_1 = __importDefault(require("../config/development"));
const cloudinary_1 = require("cloudinary");
cloudinary_1.v2.config({
    cloud_name: development_1.default.cloudinary.cloudinaryCloudName,
    api_key: development_1.default.cloudinary.cloudinaryApiKey,
    api_secret: development_1.default.cloudinary.cloudinaryApiSecret,
});
class CloudinaryStorageService {
    async uploadFile(file, options = {}) {
        return new Promise((resolve, reject) => {
            const folder = options.folder || development_1.default.cloudinary.cloudinaryFolder;
            const uploadOptions = {
                folder,
                resource_type: 'image', // Tipo literal
                ...options,
            };
            const stream = cloudinary_1.v2.uploader.upload_stream(uploadOptions, (error, result) => {
                if (error)
                    reject(error);
                else
                    resolve(result);
            });
            stream.end(file);
        });
    }
    async deleteFile(publicId) {
        return cloudinary_1.v2.uploader.destroy(publicId);
    }
    async createFolderIfNotExists(path) {
        try {
            await cloudinary_1.v2.api.create_folder(path);
        }
        catch (error) {
            // Cloudinary lanza http_code 409 si la carpeta ya existe
            if (error?.http_code === 409) {
                return;
            }
            throw error;
        }
    }
    async deleteFolder(path) {
        try {
            await cloudinary_1.v2.api.delete_folder(path, { recursive: true });
        }
        catch (error) {
            // Cloudinary lanza http_code 404 si la carpeta no existe
            if (error?.http_code === 404) {
                console.error(`Error al borrar carpeta en Cloudinary (${path}):`, error);
                throw error;
            }
        }
    }
}
exports.CloudinaryStorageService = CloudinaryStorageService;
//# sourceMappingURL=CloudinaryStorageService.js.map