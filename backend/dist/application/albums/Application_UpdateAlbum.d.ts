import { IAlbumRepository } from "../../domain/repositories/IAlbumRepository";
export declare class Application_UpdateAlbum {
    private albumRepository;
    constructor(albumRepository: IAlbumRepository);
    execute(albumId: string, albumData: any, changes: any): Promise<import("../dtos/album.dto").AlbumDto>;
}
