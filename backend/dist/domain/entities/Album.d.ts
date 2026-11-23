interface AlbumProps {
    id: string;
    title: string;
    description?: string | null;
    folder: string;
    userId: string;
    createdAt: Date;
    updatedAt?: Date | null;
    photoCount?: number;
}
export declare class Album {
    readonly id: string;
    readonly title: string;
    readonly description: string | null;
    readonly folder: string;
    readonly userId: string;
    readonly createdAt: Date;
    readonly updatedAt: Date | null;
    readonly photoCount: number;
    constructor(props: AlbumProps);
    canAddPhoto(currentPhotoCount: number): boolean;
}
export {};
