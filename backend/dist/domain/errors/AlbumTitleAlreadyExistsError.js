"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlbumTitleAlreadyExistsError = void 0;
class AlbumTitleAlreadyExistsError extends Error {
    constructor(message = 'Ya existe un álbum con ese título') {
        super(message);
        this.name = 'AlbumTitleAlreadyExistsError';
    }
}
exports.AlbumTitleAlreadyExistsError = AlbumTitleAlreadyExistsError;
//# sourceMappingURL=AlbumTitleAlreadyExistsError.js.map