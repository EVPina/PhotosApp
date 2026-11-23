"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlbumLimitReachedError = void 0;
class AlbumLimitReachedError extends Error {
    constructor(message = "Limite de albumes alcanzado") {
        super(message);
        this.name = "Limite de albumes alcanzado";
    }
}
exports.AlbumLimitReachedError = AlbumLimitReachedError;
//# sourceMappingURL=AlbumLimitReachedError.js.map