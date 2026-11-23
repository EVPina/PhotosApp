export declare class AlbumDto {
    id: string;
    userId: string;
    title: string;
    description?: string | null;
    folder: string;
    photoCount?: number;
    createdAt: Date;
    updatedAt?: Date | null;
}
export interface CreateAlbumDto {
    userId: string;
    title: string;
    description?: string | null;
    folder: string;
}
export interface UpdateAlbumDto {
    title?: string;
    description?: string;
}
