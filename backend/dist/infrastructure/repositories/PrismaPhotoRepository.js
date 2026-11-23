"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaPhotoRepository = void 0;
const class_transformer_1 = require("class-transformer");
const photo_dto_1 = require("../../application/dtos/photo.dto");
const prismaClient_1 = __importDefault(require("../database/prismaClient"));
class PrismaPhotoRepository {
    async findPhotoById(photo_id) {
        const photo = await prismaClient_1.default.photo.findUnique({
            where: { id: photo_id },
        });
        if (!photo)
            return null;
        return photo ? (0, class_transformer_1.plainToInstance)(photo_dto_1.PhotoDto, photo) : null;
    }
    async findPhotoByAlbumId(album_id) {
        const photos = await prismaClient_1.default.photo.findMany({
            where: { albumId: album_id },
            orderBy: { createdAt: 'desc' },
        });
        return photos.map((p) => (0, class_transformer_1.plainToInstance)(photo_dto_1.PhotoDto, p));
    }
    async createPhoto(photoData) {
        const photo = await prismaClient_1.default.photo.create({ data: photoData });
        return (0, class_transformer_1.plainToInstance)(photo_dto_1.PhotoDto, photo);
    }
    async countByAlbumId(albumId) {
        return prismaClient_1.default.photo.count({ where: { albumId } });
    }
    async deletePhoto(photo_id) {
        await prismaClient_1.default.photo.delete({ where: { id: photo_id } });
    }
}
exports.PrismaPhotoRepository = PrismaPhotoRepository;
//# sourceMappingURL=PrismaPhotoRepository.js.map