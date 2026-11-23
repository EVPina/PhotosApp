"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application_GetAlbumPhotos = void 0;
class Application_GetAlbumPhotos {
    AlbumRepository;
    photoRepository;
    constructor(AlbumRepository, photoRepository) {
        this.AlbumRepository = AlbumRepository;
        this.photoRepository = photoRepository;
    }
    async execute(albumId, userId) {
        // 1. Verificar que el álbum existe y pertenece al usuario
        const album = await this.AlbumRepository.findAlbumById(albumId);
        if (!album || album.userId !== userId) {
            throw new Error('Album not found');
        }
        // 2. Devolver las fotos
        return this.photoRepository.findPhotoByAlbumId(albumId);
    }
}
exports.Application_GetAlbumPhotos = Application_GetAlbumPhotos;
//# sourceMappingURL=Application_GetAlbumPhotos.js.map