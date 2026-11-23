import { AlbumDto, CreateAlbumDto, UpdateAlbumDto } from "../../application/dtos/album.dto";
import { IAlbumRepository } from "../../domain/repositories/IAlbumRepository";
export declare class PrismaAlbumRepository implements IAlbumRepository {
    findAlbumById(album_id: string): Promise<AlbumDto | null>;
    findByUserId(userId: string): Promise<AlbumDto[]>;
    countByUserId(userId: string): Promise<number>;
    countByAlbumId(albumId: string): Promise<number>;
    createAlbum(albumData: CreateAlbumDto): Promise<AlbumDto>;
    updateAlbum(album_id: string, changes: UpdateAlbumDto): Promise<AlbumDto>;
    deleteAlbum(album_id: string): Promise<void>;
    existsByUserIdAndTitle(userId: string, title: string): Promise<boolean>;
}
