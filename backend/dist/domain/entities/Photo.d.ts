interface PhotoProps {
    id: string;
    title: string;
    description: string;
    originalName: string;
    urlimage: string;
    userId: string;
    width?: string;
    height?: string;
    albumId: string;
    createdAt: Date;
    updatedAt?: Date;
}
export declare class Photo {
    readonly id: string;
    readonly title: string;
    readonly description: string;
    readonly originalName: string;
    readonly urlimage: string;
    readonly albumId: string;
    readonly width: string | undefined;
    readonly height: string | undefined;
    readonly createdAt: Date;
    readonly updatedAt: Date | undefined;
    constructor(props: PhotoProps);
}
export {};
