"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Photo = void 0;
class Photo {
    id;
    title;
    description;
    originalName;
    urlimage;
    albumId;
    width;
    height;
    createdAt;
    updatedAt;
    constructor(props) {
        {
            this.id = props.id;
            this.title = props.title;
            this.description = props.description;
            this.originalName = props.originalName;
            this.urlimage = props.urlimage;
            this.width = props.width;
            this.height = props.height;
            this.albumId = props.albumId;
            this.createdAt = props.createdAt;
            this.updatedAt = props.updatedAt;
        }
    }
}
exports.Photo = Photo;
//# sourceMappingURL=Photo.js.map