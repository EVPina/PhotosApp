import { NextFunction, Request, Response } from "express";
import { Application_CreateAlbum } from "../../application/albums/Application_CreateAlbum";
import { Application_DeleteAlbum } from "../../application/albums/Application_DeleteAlbum";
import { Application_GetUserAlbums } from "../../application/albums/Application_GetUserAlbums";
import { Application_UpdateAlbum } from "../../application/albums/Application_UpdateAlbum";
export declare class AlbumController {
    private application_CreateAlbum;
    private application_GetUserAlbums;
    private application_UpdateAlbum;
    private application_DeleteAlbum;
    constructor(application_CreateAlbum: Application_CreateAlbum, application_GetUserAlbums: Application_GetUserAlbums, application_UpdateAlbum: Application_UpdateAlbum, application_DeleteAlbum: Application_DeleteAlbum);
    createAlbum(req: Request, res: Response, next: NextFunction): Promise<void>;
    getAll(req: Request, res: Response, next: NextFunction): Promise<void>;
    update(req: Request, res: Response, next: NextFunction): Promise<void>;
    delete(req: Request, res: Response, next: NextFunction): Promise<void>;
}
