import { IAlbumRepository } from "../../domain/repositories/IAlbumRepository";
import { IPhotoRepository } from "../../domain/repositories/IPhotoRepository";
import { PhotoDto } from "../dtos/photo.dto";
export declare class Application_GetAlbumPhotos {
    private AlbumRepository;
    private photoRepository;
    constructor(AlbumRepository: IAlbumRepository, photoRepository: IPhotoRepository);
    execute(albumId: string, userId: string): Promise<PhotoDto[]>;
}
