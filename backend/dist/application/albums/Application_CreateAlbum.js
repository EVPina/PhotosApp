"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application_CreateAlbum = void 0;
const User_1 = require("../../domain/entities/User");
const AlbumLimitReachedError_1 = require("../../domain/errors/AlbumLimitReachedError");
const AlbumTitleAlreadyExistsError_1 = require("../../domain/errors/AlbumTitleAlreadyExistsError");
const slugify_1 = require("../../shared/utils/slugify");
class Application_CreateAlbum {
    albumRepository;
    userRepository;
    storageService;
    constructor(albumRepository, userRepository, storageService) {
        this.albumRepository = albumRepository;
        this.userRepository = userRepository;
        this.storageService = storageService;
    }
    async execute(userId, title, description) {
        const userDto = await this.userRepository.findUserById(userId);
        if (!userDto) {
            throw new Error("No se encontro el usuario");
        }
        const countalbums = await this.albumRepository.countByUserId(userId);
        const user = new User_1.User({ id: userDto.id,
            email: userDto.email,
            name: userDto.name ?? undefined,
            passwordHash: userDto.passwordHash,
            createdAt: userDto.createdAt,
            updatedAt: userDto.updatedAt ?? undefined });
        if (!user.CanCreateAlbum(countalbums)) {
            throw new AlbumLimitReachedError_1.AlbumLimitReachedError();
        }
        const exists = await this.albumRepository.existsByUserIdAndTitle(userId, title);
        if (exists)
            throw new AlbumTitleAlreadyExistsError_1.AlbumTitleAlreadyExistsError();
        // 1. Obtenemos la carpeta principal (ej. "PhotosApp")
        const baseFolder = 'PhotosApp';
        const userName = (userDto.name || userDto.email.split('@')[0] || 'user').trim();
        const userFolder = `${baseFolder}/${(0, slugify_1.slugify)(userName)}_${userId}`;
        const albumFolderName = (0, slugify_1.slugify)(title);
        const albumFolderPath = `${userFolder}/${albumFolderName}`;
        await this.storageService.createFolderIfNotExists(userFolder);
        await this.storageService.createFolderIfNotExists(albumFolderPath);
        const createData = { userId, title, description, folder: albumFolderPath };
        return this.albumRepository.createAlbum(createData);
    }
}
exports.Application_CreateAlbum = Application_CreateAlbum;
//# sourceMappingURL=Application_CreateAlbum.js.map