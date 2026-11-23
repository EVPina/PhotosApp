"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application_UpdateAlbum = void 0;
class Application_UpdateAlbum {
    albumRepository;
    constructor(albumRepository) {
        this.albumRepository = albumRepository;
    }
    async execute(albumId, albumData, changes) {
        const existingAlbum = await this.albumRepository.findAlbumById(albumId);
        if (!existingAlbum) {
            throw new Error("Album not found");
        }
        const allowedChanges = {};
        if (changes.title !== undefined)
            allowedChanges.title = changes.title;
        if (changes.description !== undefined)
            allowedChanges.description = changes.description;
        return this.albumRepository.updateAlbum(albumId, allowedChanges);
    }
}
exports.Application_UpdateAlbum = Application_UpdateAlbum;
//# sourceMappingURL=Application_UpdateAlbum.js.map