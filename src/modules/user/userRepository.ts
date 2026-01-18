import { UserDto, CreateUserRequest, Role } from '@modular/contracts';
import { PrismaUserRepository } from './prismaUserRepository';

export interface IUserRepository {
    create(data: CreateUserRequest): Promise<UserDto>;
    update(id: string, data: Partial<CreateUserRequest>): Promise<UserDto>;
    delete(id: string): Promise<void>;
    findByEmail(email: string): Promise<UserDto | null>;
    findById(id: string): Promise<UserDto | null>;
    findAll(): Promise<UserDto[]>;
}

export class InMemoryUserRepository implements IUserRepository {
    private users: UserDto[] = [];
    async create(data: CreateUserRequest): Promise<UserDto> {
        return {} as UserDto;
    }
    async update(id: string, data: Partial<CreateUserRequest>): Promise<UserDto> { return {} as UserDto; }
    async delete(id: string): Promise<void> { }
    async findByEmail(email: string): Promise<UserDto | null> { return null; }
    async findById(id: string): Promise<UserDto | null> { return null; }
    async findAll(): Promise<UserDto[]> { return []; }
}

let userRepositoryInstance: IUserRepository;

export const getUserRepository = (): IUserRepository => {
    if (!userRepositoryInstance) {
        userRepositoryInstance = new PrismaUserRepository();
    }
    return userRepositoryInstance;
};
