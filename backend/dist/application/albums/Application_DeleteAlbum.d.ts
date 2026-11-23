import { IAlbumRepository } from "../../domain/repositories/IAlbumRepository";
import { IPhotoRepository } from "../../domain/repositories/IPhotoRepository";
import { IStorageService } from "../ports/IStorageService";
export declare class Application_DeleteAlbum {
    private AlbumRepository;
    private storageService;
    private photoRepository;
    constructor(AlbumRepository: IAlbumRepository, storageService: IStorageService, photoRepository: IPhotoRepository);
    execute(albumId: string, userId: string): Promise<void>;
}
