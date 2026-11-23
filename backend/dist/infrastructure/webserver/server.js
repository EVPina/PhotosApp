"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const development_1 = __importDefault(require("../config/development"));
const swagger_1 = require("./swagger");
// Repositorios
const PrismaUserRepository_1 = require("../repositories/PrismaUserRepository");
// Servicios
const BcryptHashService_1 = require("../services/BcryptHashService");
const JwtTokenService_1 = require("../services/JwtTokenService");
// Casos de uso
const Application_LoginUser_1 = require("../../application/auth/Application_LoginUser");
const Application_RegisterUser_1 = require("../../application/auth/Application_RegisterUser");
const Application_GetUserAlbums_1 = require("../../application/albums/Application_GetUserAlbums");
const Application_CreateAlbum_1 = require("../../application/albums/Application_CreateAlbum");
const Application_UpdateAlbum_1 = require("../../application/albums/Application_UpdateAlbum");
const Application_DeleteAlbum_1 = require("../../application/albums/Application_DeleteAlbum");
// Controladores
const AuthController_1 = require("../../interfaces/controller/AuthController");
// Rutas
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const Application_RefreshToken_1 = require("../../application/auth/Application_RefreshToken");
const errorHandler_1 = require("./middlewares/errorHandler");
const AlbumController_1 = require("../../interfaces/controller/AlbumController");
const PrismaAlbumRepository_1 = require("../repositories/PrismaAlbumRepository");
const PrismaPhotoRepository_1 = require("../repositories/PrismaPhotoRepository");
const CloudinaryStorageService_1 = require("../services/CloudinaryStorageService");
const albumRoutes_1 = __importDefault(require("./routes/albumRoutes"));
const Application_UploadPhoto_1 = require("../../application/photos/Application_UploadPhoto");
const PhotoController_1 = require("../../interfaces/controller/PhotoController");
const Application_DeletePhoto_1 = require("../../application/photos/Application_DeletePhoto");
const Application_GetPhotoDetail_1 = require("../../application/photos/Application_GetPhotoDetail");
const Application_GetAlbumPhotos_1 = require("../../application/photos/Application_GetAlbumPhotos");
const photoRoutes_1 = __importDefault(require("./routes/photoRoutes"));
// 1. Instanciar repositorios
const userRepository = new PrismaUserRepository_1.PrismaUserRepository();
const albumRepository = new PrismaAlbumRepository_1.PrismaAlbumRepository();
const photoRepository = new PrismaPhotoRepository_1.PrismaPhotoRepository();
// 2. Instanciar servicios
const hashService = new BcryptHashService_1.BcryptHashService();
const tokenService = new JwtTokenService_1.JwTokenService();
const storageService = new CloudinaryStorageService_1.CloudinaryStorageService();
// 3. Instanciar casos de use
const registerUser = new Application_RegisterUser_1.AplicationRegisterUser(userRepository, hashService);
const loginUser = new Application_LoginUser_1.Application_LoginUser(userRepository, hashService, tokenService);
const refreshToken = new Application_RefreshToken_1.Application_RefreshToken(tokenService, userRepository);
const getUserAlbum = new Application_GetUserAlbums_1.Application_GetUserAlbums(albumRepository);
const createAlbum = new Application_CreateAlbum_1.Application_CreateAlbum(albumRepository, userRepository, storageService);
const deleteAlbum = new Application_DeleteAlbum_1.Application_DeleteAlbum(albumRepository, storageService, photoRepository);
const updateAlbum = new Application_UpdateAlbum_1.Application_UpdateAlbum(albumRepository);
const uploadPhoto = new Application_UploadPhoto_1.Application_UploadPhoto(photoRepository, albumRepository, storageService);
const getAlbumPhotos = new Application_GetAlbumPhotos_1.Application_GetAlbumPhotos(albumRepository, photoRepository);
const getPhotoDetail = new Application_GetPhotoDetail_1.Application_GetPhotoDetail(photoRepository, albumRepository);
const deletePhoto = new Application_DeletePhoto_1.Application_DeletePhoto(photoRepository, albumRepository, storageService);
// 4. Instanciar controladores
const authController = new AuthController_1.AuthController(registerUser, loginUser, refreshToken);
const albumController = new AlbumController_1.AlbumController(createAlbum, getUserAlbum, updateAlbum, deleteAlbum);
const photoController = new PhotoController_1.PhotoController(uploadPhoto, getAlbumPhotos, getPhotoDetail, deletePhoto);
// 5. Crear aplicación Express
const app = (0, express_1.default)();
exports.app = app;
(0, swagger_1.setupSwagger)(app);
// 6. Middlewares globales
app.use((0, cors_1.default)({ origin: development_1.default.corsOrigin, credentials: true }));
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// 7. Montar rutas
app.use('/api/auth', (0, authRoutes_1.default)(authController));
app.use('/api/albums', (0, albumRoutes_1.default)(albumController));
app.use('/api/albums', (0, photoRoutes_1.default)(photoController));
// Middleware de manejo de errores (SIEMPRE AL FINAL)
app.use(errorHandler_1.errorHandler);
// 10. Iniciar servidor solo si no es entorno de prueba
if (process.env.NODE_ENV !== 'test') {
    const port = development_1.default.port;
    app.listen(port, () => {
        console.log(`🚀 Server running on http://localhost:${port}`);
    });
}
//# sourceMappingURL=server.js.map