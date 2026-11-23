import { IAlbumRepository } from "../../domain/repositories/IAlbumRepository";
import { IPhotoRepository } from "../../domain/repositories/IPhotoRepository";
import { PhotoDto } from "../dtos/photo.dto";
export declare class Application_GetPhotoDetail {
    private photoRepository;
    private albumRepository;
    constructor(photoRepository: IPhotoRepository, albumRepository: IAlbumRepository);
    execute(photoId: string, userId: string): Promise<PhotoDto>;
}
