"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Album = void 0;
class Album {
    id;
    title;
    description;
    folder;
    userId;
    createdAt;
    updatedAt;
    photoCount;
    constructor(props) {
        this.id = props.id;
        this.title = props.title;
        this.description = props.description ?? null;
        this.folder = props.folder;
        this.userId = props.userId;
        this.createdAt = props.createdAt;
        this.updatedAt = props.updatedAt ?? null;
        this.photoCount = props.photoCount ?? 0;
    }
    canAddPhoto(currentPhotoCount) {
        return currentPhotoCount < 20;
    }
}
exports.Album = Album;
//# sourceMappingURL=Album.js.map