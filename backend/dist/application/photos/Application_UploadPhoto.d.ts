import { IAlbumRepository } from "../../domain/repositories/IAlbumRepository";
import { IPhotoRepository } from "../../domain/repositories/IPhotoRepository";
import { PhotoDto } from "../dtos/photo.dto";
import { IStorageService } from "../ports/IStorageService";
interface UploadPhotoInput {
    albumId: string;
    userId: string;
    fileBuffer: Buffer;
    originalName: string;
    mimeType: string;
}
export declare class Application_UploadPhoto {
    private PhotoRepository;
    private AlbumRepository;
    private storageService;
    constructor(PhotoRepository: IPhotoRepository, AlbumRepository: IAlbumRepository, storageService: IStorageService);
    execute(photoData: UploadPhotoInput): Promise<PhotoDto>;
}
export {};
