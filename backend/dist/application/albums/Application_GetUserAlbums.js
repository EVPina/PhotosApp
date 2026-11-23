"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application_GetUserAlbums = void 0;
class Application_GetUserAlbums {
    AlbumRepository;
    constructor(AlbumRepository) {
        this.AlbumRepository = AlbumRepository;
    }
    async execute(userId) {
        return this.AlbumRepository.findByUserId(userId);
    }
}
exports.Application_GetUserAlbums = Application_GetUserAlbums;
//# sourceMappingURL=Application_GetUserAlbums.js.map