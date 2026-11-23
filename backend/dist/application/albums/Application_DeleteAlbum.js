"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application_DeleteAlbum = void 0;
class Application_DeleteAlbum {
    AlbumRepository;
    storageService;
    photoRepository;
    constructor(AlbumRepository, storageService, photoRepository) {
        this.AlbumRepository = AlbumRepository;
        this.storageService = storageService;
        this.photoRepository = photoRepository;
    }
    async execute(albumId, userId) {
        const existingAlbum = await this.AlbumRepository.findAlbumById(albumId);
        if (!existingAlbum) {
            throw new Error("No se encuentra Album");
        }
        const photos = await this.photoRepository.findPhotoByAlbumId(albumId);
        await Promise.all(photos.map(async (photo) => { await this.storageService.deleteFile(photo.publicId); }));
        if (existingAlbum.folder) {
            await this.storageService.deleteFolder(existingAlbum.folder);
        }
        return this.AlbumRepository.deleteAlbum(albumId);
    }
}
exports.Application_DeleteAlbum = Application_DeleteAlbum;
//# sourceMappingURL=Application_DeleteAlbum.js.map