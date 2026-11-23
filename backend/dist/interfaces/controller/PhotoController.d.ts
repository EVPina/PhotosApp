import { Request, Response, NextFunction } from "express";
import { Application_DeletePhoto } from "../../application/photos/Application_DeletePhoto";
import { Application_GetAlbumPhotos } from "../../application/photos/Application_GetAlbumPhotos";
import { Application_GetPhotoDetail } from "../../application/photos/Application_GetPhotoDetail";
import { Application_UploadPhoto } from "../../application/photos/Application_UploadPhoto";
export declare class PhotoController {
    private uploadPhoto;
    private getAlbumPhotos;
    private getPhoto;
    private deletePhoto;
    constructor(uploadPhoto: Application_UploadPhoto, getAlbumPhotos: Application_GetAlbumPhotos, getPhoto: Application_GetPhotoDetail, deletePhoto: Application_DeletePhoto);
    uploadPhotoHandler(req: Request, res: Response, next: NextFunction): Promise<void>;
    getAlbumPhotosHandler(req: Request, res: Response, next: NextFunction): Promise<void>;
    getPhotoDetailHandler(req: Request, res: Response, next: NextFunction): Promise<void>;
    deletePhotoHandler(req: Request, res: Response, next: NextFunction): Promise<void>;
}
