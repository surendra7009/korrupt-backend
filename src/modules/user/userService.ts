import { CreateUserRequest, UserDto } from '@modular/contracts';
import { IUserRepository, getUserRepository } from './userRepository';
import { AppError } from '../../core/errors/globalErrorHandler';

export class UserService {
    private repo: IUserRepository;

    constructor(repo?: IUserRepository) {
        this.repo = repo || getUserRepository();
    }

    async createUser(data: CreateUserRequest): Promise<UserDto> {
        const existing = await this.repo.findByEmail(data.email);
        if (existing) {
            throw new AppError('User already exists');
        }
        return this.repo.create(data);
    }

    async updateUser(id: string, data: Partial<CreateUserRequest>): Promise<UserDto> {
        await this.getUser(id); // Ensure exists
        return this.repo.update(id, data);
    }

    async deleteUser(id: string): Promise<void> {
        await this.getUser(id); // Ensure exists
        return this.repo.delete(id);
    }

    async getUser(id: string): Promise<UserDto> {
        const user = await this.repo.findById(id);
        if (!user) {
            throw new AppError('User not found', 404);
        }
        return user;
    }

    async findByEmail(email: string): Promise<UserDto | null> {
        return this.repo.findByEmail(email);
    }

    async getAllUsers(): Promise<UserDto[]> {
        return this.repo.findAll();
    }
}

export const userService = new UserService();
