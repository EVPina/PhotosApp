"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlbumController = void 0;
class AlbumController {
    application_CreateAlbum;
    application_GetUserAlbums;
    application_UpdateAlbum;
    application_DeleteAlbum;
    constructor(application_CreateAlbum, application_GetUserAlbums, application_UpdateAlbum, application_DeleteAlbum) {
        this.application_CreateAlbum = application_CreateAlbum;
        this.application_GetUserAlbums = application_GetUserAlbums;
        this.application_UpdateAlbum = application_UpdateAlbum;
        this.application_DeleteAlbum = application_DeleteAlbum;
    }
    async createAlbum(req, res, next) {
        try {
            const userId = req.userId;
            const { title, description } = req.body;
            console.log('userId:', userId);
            if (!userId) {
                res.status(401).json({ message: 'No autenticado. Inicia sesión de nuevo.' });
                return;
            }
            const album = await this.application_CreateAlbum.execute(userId, title, description);
            res.status(201).json(album);
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const userId = req.userId;
            const albums = await this.application_GetUserAlbums.execute(userId);
            res.json(albums);
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const albumId = req.params.id;
            const userId = req.userId;
            const changes = req.body;
            const album = await this.application_UpdateAlbum.execute(albumId, userId, changes);
            res.json(album);
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            const albumId = req.params.id;
            const userId = req.userId;
            await this.application_DeleteAlbum.execute(albumId, userId);
            res.json({ message: 'Album deleted' });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AlbumController = AlbumController;
//# sourceMappingURL=AlbumController.js.map