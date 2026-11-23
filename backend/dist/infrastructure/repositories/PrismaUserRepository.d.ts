import { CreateUserDto, UserDto } from "../../application/dtos/user.dto";
import { IUserRepository } from "../../domain/repositories/IUserRepository";
export declare class PrismaUserRepository implements IUserRepository {
    findUserById(id: string): Promise<UserDto | null>;
    findByEmail(email: string): Promise<UserDto | null>;
    create(userData: CreateUserDto): Promise<UserDto>;
    update(userData: Object): Promise<UserDto>;
}
