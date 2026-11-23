export declare class PhotoDto {
    id: string;
    albumId: string;
    publicId: string;
    urlImage: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    createdAt: Date;
    updatedAt?: Date | null;
}
export type CreatePhotoDto = Omit<PhotoDto, 'id' | 'createdAt' | 'updatedAt'>;
