"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhotoController = void 0;
class PhotoController {
    uploadPhoto;
    getAlbumPhotos;
    getPhoto;
    deletePhoto;
    constructor(uploadPhoto, getAlbumPhotos, getPhoto, deletePhoto) {
        this.uploadPhoto = uploadPhoto;
        this.getAlbumPhotos = getAlbumPhotos;
        this.getPhoto = getPhoto;
        this.deletePhoto = deletePhoto;
    }
    async uploadPhotoHandler(req, res, next) {
        try {
            const albumId = req.params.albumId;
            const userId = req.userId;
            const file = req.file;
            if (!file) {
                res.status(400).json({ message: 'No file uploaded' });
                return;
            }
            const photo = await this.uploadPhoto.execute({
                albumId,
                userId,
                fileBuffer: file.buffer,
                originalName: file.originalname,
                mimeType: file.mimetype
            });
            res.status(201).json(photo);
        }
        catch (error) {
            next("Error uploading photo:");
            res.status(500).json({ error: "Error uploading photo" });
        }
    }
    async getAlbumPhotosHandler(req, res, next) {
        try {
            const albumId = req.params.albumId;
            const userId = req.userId;
            const photos = await this.getAlbumPhotos.execute(albumId, userId);
            res.status(200).json(photos);
        }
        catch (error) {
            next(error);
        }
    }
    async getPhotoDetailHandler(req, res, next) {
        try {
            const photoId = req.params.id;
            const userId = req.userId;
            if (!photoId) {
                res.status(400).json({ message: 'Photo id is required' });
                return;
            }
            const photo = await this.getPhoto.execute(photoId, userId);
            res.status(200).json(photo);
        }
        catch (error) {
            next(error);
        }
    }
    async deletePhotoHandler(req, res, next) {
        try {
            const photoId = req.params.id;
            const userId = req.userId;
            await this.deletePhoto.execute(photoId, userId);
            res.status(200).json({ message: "Photo deleted successfully" });
        }
        catch (error) {
            next(error);
            res.status(500).json({ error: "Error deleting photo" });
        }
    }
}
exports.PhotoController = PhotoController;
//# sourceMappingURL=PhotoController.js.map