"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application_GetPhotoDetail = void 0;
class Application_GetPhotoDetail {
    photoRepository;
    albumRepository;
    constructor(photoRepository, albumRepository) {
        this.photoRepository = photoRepository;
        this.albumRepository = albumRepository;
    }
    async execute(photoId, userId) {
        // 1. Buscar la foto
        const photo = await this.photoRepository.findPhotoById(photoId);
        if (!photo)
            throw new Error('Photo not found');
        // 2. Verificar que el álbum pertenece al usuario
        const album = await this.albumRepository.findAlbumById(photo.albumId);
        if (!album || album.userId !== userId) {
            throw new Error('Photo not found');
        }
        return photo;
    }
}
exports.Application_GetPhotoDetail = Application_GetPhotoDetail;
//# sourceMappingURL=Application_GetPhotoDetail.js.map