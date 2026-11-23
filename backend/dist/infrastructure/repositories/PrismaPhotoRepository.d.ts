import { CreatePhotoDto, PhotoDto } from "../../application/dtos/photo.dto";
import { IPhotoRepository } from "../../domain/repositories/IPhotoRepository";
export declare class PrismaPhotoRepository implements IPhotoRepository {
    findPhotoById(photo_id: string): Promise<PhotoDto | null>;
    findPhotoByAlbumId(album_id: string): Promise<PhotoDto[]>;
    createPhoto(photoData: CreatePhotoDto): Promise<PhotoDto>;
    countByAlbumId(albumId: string): Promise<number>;
    deletePhoto(photo_id: string): Promise<void>;
}
