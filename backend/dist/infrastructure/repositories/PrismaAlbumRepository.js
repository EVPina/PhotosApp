"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaAlbumRepository = void 0;
const class_transformer_1 = require("class-transformer");
const album_dto_1 = require("../../application/dtos/album.dto");
const prismaClient_1 = __importDefault(require("../database/prismaClient"));
class PrismaAlbumRepository {
    async findAlbumById(album_id) {
        const album = await prismaClient_1.default.album.findUnique({
            where: { id: album_id },
            include: { _count: { select: { Photo: true } } },
        });
        if (!album)
            return null;
        return (0, class_transformer_1.plainToInstance)(album_dto_1.AlbumDto, {
            ...album,
            photoCount: album._count.Photo,
        });
    }
    async findByUserId(userId) {
        console.log("Finding albums for userId:", userId); // Debugging line
        const albums = await prismaClient_1.default.album.findMany({
            where: { userId },
            include: { _count: { select: { Photo: true } } },
            orderBy: { createdAt: 'desc' }
        });
        return albums.map((album) => (0, class_transformer_1.plainToInstance)(album_dto_1.AlbumDto, {
            ...album,
            photoCount: album._count.Photo,
        }));
    }
    async countByUserId(userId) {
        const count = await prismaClient_1.default.album.count({
            where: { userId: userId },
        });
        return count;
    }
    // PrismaAlbumRepository
    async countByAlbumId(albumId) {
        return prismaClient_1.default.photo.count({ where: { albumId } });
    }
    async createAlbum(albumData) {
        const album = await prismaClient_1.default.album.create({ data: {
                userId: albumData.userId,
                title: albumData.title,
                description: albumData.description ?? null,
                folder: albumData.folder,
            } });
        return (0, class_transformer_1.plainToInstance)(album_dto_1.AlbumDto, album);
    }
    async updateAlbum(album_id, changes) {
        const album = await prismaClient_1.default.album.update({ where: { id: album_id }, data: changes });
        return (0, class_transformer_1.plainToInstance)(album_dto_1.AlbumDto, album);
    }
    async deleteAlbum(album_id) {
        await prismaClient_1.default.album.delete({ where: { id: album_id } });
    }
    async existsByUserIdAndTitle(userId, title) {
        const count = await prismaClient_1.default.album.count({
            where: { userId, title },
        });
        return count > 0;
    }
}
exports.PrismaAlbumRepository = PrismaAlbumRepository;
//# sourceMappingURL=PrismaAlbumRepository.js.map