"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    id;
    email;
    name;
    passwordHash;
    createdAt;
    updatedAt;
    constructor(props) {
        this.id = props.id;
        this.email = props.email;
        this.name = props.name;
        this.passwordHash = props.passwordHash;
        this.createdAt = props.createdAt;
        this.updatedAt = props.updatedAt;
    }
    CanCreateAlbum(currentAlbumCount) {
        return currentAlbumCount < 5;
    }
}
exports.User = User;
//# sourceMappingURL=User.js.map