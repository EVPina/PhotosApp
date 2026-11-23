"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const jsonwebtoken_1 = require("jsonwebtoken");
const AlbumLimitReachedError_1 = require("../../../domain/errors/AlbumLimitReachedError");
const PhotoLimitReachedError_1 = require("../../../domain/errors/PhotoLimitReachedError");
const AlbumTitleAlreadyExistsError_1 = require("../../../domain/errors/AlbumTitleAlreadyExistsError");
function errorHandler(err, req, res, next) {
    // ⚠️ SI LOS HEADERS YA SE ENVIARON, DELEGAR AL MANEJADOR POR DEFECTO DE EXPRESS
    if (res.headersSent) {
        return next(err);
    }
    console.error(err);
    // Errores de JWT
    if (err instanceof jsonwebtoken_1.TokenExpiredError) {
        return res.status(401).json({ message: 'Token expired' });
    }
    if (err instanceof jsonwebtoken_1.JsonWebTokenError || err instanceof jsonwebtoken_1.NotBeforeError) {
        return res.status(401).json({ message: 'Invalid token' });
    }
    //  Errores de dominio
    if (err instanceof AlbumLimitReachedError_1.AlbumLimitReachedError || err instanceof PhotoLimitReachedError_1.PhotoLimitReachedError) {
        return res.status(400).json({ message: err.message });
    }
    // Errores comunes
    if (err.message === 'Email already in use') {
        return res.status(409).json({ message: err.message });
    }
    if (err.message === 'Invalid credentials') {
        return res.status(401).json({ message: err.message });
    }
    if (err.message === 'Album not found' || err.message === 'Photo not found') {
        return res.status(404).json({ message: err.message });
    }
    if (err instanceof AlbumTitleAlreadyExistsError_1.AlbumTitleAlreadyExistsError) {
        return res.status(409).json({ message: err.message });
    }
    if (err instanceof PhotoLimitReachedError_1.PhotoLimitReachedError) {
        return res.status(400).json({ message: err.message });
    }
    if (err.message === 'Invalid file type') {
        return res.status(400).json({ message: err.message });
    }
    if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ message: 'File too large (max 10MB)' });
    }
    if (err.message === 'Photo not found') {
        return res.status(404).json({ message: err.message });
    }
    // Error por defecto
    return res.status(500).json({ message: 'Internal server error' });
}
//# sourceMappingURL=errorHandler.js.map