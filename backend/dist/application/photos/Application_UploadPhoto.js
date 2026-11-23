"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application_UploadPhoto = void 0;
const Album_1 = require("../../domain/entities/Album");
const PhotoLimitReachedError_1 = require("../../domain/errors/PhotoLimitReachedError");
class Application_UploadPhoto {
    PhotoRepository;
    AlbumRepository;
    storageService;
    constructor(PhotoRepository, AlbumRepository, storageService) {
        this.PhotoRepository = PhotoRepository;
        this.AlbumRepository = AlbumRepository;
        this.storageService = storageService;
    }
    async execute(photoData) {
        const albumdto = await this.AlbumRepository.findAlbumById(photoData.albumId);
        if (!albumdto) {
            throw new Error("No se encontro Album");
        }
        const album = new Album_1.Album({
            id: albumdto.id,
            userId: albumdto.userId,
            title: albumdto.title,
            description: albumdto.description,
            folder: albumdto.folder,
            createdAt: albumdto.createdAt,
            updatedAt: albumdto.updatedAt,
            photoCount: albumdto.photoCount,
        });
        const photocount = await this.AlbumRepository.countByAlbumId(photoData.albumId);
        if (!album.canAddPhoto(photocount)) {
            throw new PhotoLimitReachedError_1.PhotoLimitReachedError("Se ha alcanzado el limite de fotos para este album");
        }
        const uploadResult = await this.storageService.uploadFile(photoData.fileBuffer, { folder: album.folder });
        if (!uploadResult)
            throw new Error("Error al subir la foto");
        const createData = {
            albumId: photoData.albumId,
            originalName: photoData.originalName,
            publicId: uploadResult.public_id,
            urlImage: uploadResult.secure_url,
            mimeType: photoData.mimeType,
            sizeBytes: uploadResult.bytes,
            width: uploadResult.width ?? null,
            height: uploadResult.height ?? null,
        };
        return this.PhotoRepository.createPhoto(createData);
    }
}
exports.Application_UploadPhoto = Application_UploadPhoto;
//# sourceMappingURL=Application_UploadPhoto.js.map