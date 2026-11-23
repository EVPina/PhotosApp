import { IAlbumRepository } from "../../domain/repositories/IAlbumRepository";
import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { IStorageService } from "../ports/IStorageService";
export declare class Application_CreateAlbum {
    private albumRepository;
    private userRepository;
    private storageService;
    constructor(albumRepository: IAlbumRepository, userRepository: IUserRepository, storageService: IStorageService);
    execute(userId: string, title: string, description: string | null): Promise<import("../dtos/album.dto").AlbumDto>;
}
