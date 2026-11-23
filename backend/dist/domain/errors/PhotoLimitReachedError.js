"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhotoLimitReachedError = void 0;
class PhotoLimitReachedError extends Error {
    constructor(message) {
        super(message);
        this.name = "Limite de fotos alcanzado";
    }
}
exports.PhotoLimitReachedError = PhotoLimitReachedError;
//# sourceMappingURL=PhotoLimitReachedError.js.map