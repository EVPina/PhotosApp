import { IAlbumRepository } from "../../domain/repositories/IAlbumRepository";
import { IPhotoRepository } from "../../domain/repositories/IPhotoRepository";
import { IStorageService } from "../ports/IStorageService";
export declare class Application_DeletePhoto {
    private photoRepository;
    private albumRepository;
    private storageService;
    constructor(photoRepository: IPhotoRepository, albumRepository: IAlbumRepository, storageService: IStorageService);
    execute(photoId: string, userId: string): Promise<void>;
}
