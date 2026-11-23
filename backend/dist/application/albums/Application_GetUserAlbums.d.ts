import { IAlbumRepository } from "../../domain/repositories/IAlbumRepository";
export declare class Application_GetUserAlbums {
    private AlbumRepository;
    constructor(AlbumRepository: IAlbumRepository);
    execute(userId: string): Promise<import("../dtos/album.dto").AlbumDto[] | null>;
}
