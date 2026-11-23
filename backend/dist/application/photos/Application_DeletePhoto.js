"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application_DeletePhoto = void 0;
class Application_DeletePhoto {
    photoRepository;
    albumRepository;
    storageService;
    constructor(photoRepository, albumRepository, storageService) {
        this.photoRepository = photoRepository;
        this.albumRepository = albumRepository;
        this.storageService = storageService;
    }
    async execute(photoId, userId) {
        // 1. Buscar la foto
        const photo = await this.photoRepository.findPhotoById(photoId);
        if (!photo)
            throw new Error('Photo not found');
        // 2. Verificar propiedad a través del álbum
        const album = await this.albumRepository.findAlbumById(photo.albumId);
        if (!album || album.userId !== userId) {
            throw new Error('Photo not found');
        }
        // 3. Eliminar de Cloudinary
        await this.storageService.deleteFile(photo.publicId);
        // 4. Eliminar de BD
        await this.photoRepository.deletePhoto(photoId);
    }
}
exports.Application_DeletePhoto = Application_DeletePhoto;
//# sourceMappingURL=Application_DeletePhoto.js.map