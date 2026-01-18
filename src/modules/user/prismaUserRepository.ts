import { UserDto, CreateUserRequest, Role } from '@modular/contracts';
import { IUserRepository } from './userRepository';
import { prisma } from '../../core/database/prisma';

export class PrismaUserRepository implements IUserRepository {
    async create(data: CreateUserRequest): Promise<UserDto> {
        // Prepare role connections
        // Assuming data.roles are role names. If they are IDs, adapt accordingly.
        // For simplicity, we assume the UI sends Role IDs or Names. 
        // If names, we need to find them. If IDs, we connect.
        // Let's assume for this implementation that data.roles contains Role Names (strings).

        const roleNames = (data.roles as unknown as string[]) || ['VIEWER']; // Default to VIEWER if empty

        // We need to resolve role names to IDs, or use connect if name is unique
        // Prisma's connect accepts unique fields. Role name is unique.

        const user = await prisma.user.create({
            data: {
                email: data.email,
                password: data.password || null,
                firstName: data.firstName || null,
                lastName: data.lastName || null,
                roles: {
                    create: roleNames.map(name => ({
                        role: {
                            connect: { name }
                        }
                    }))
                },
            },
            include: { roles: { include: { role: true } } }
        });
        return this.mapToDto(user);
    }

    async update(id: string, data: Partial<CreateUserRequest>): Promise<UserDto> {
        const roleNames = (data.roles as unknown as string[]) || [];

        // Transaction/Logic to update roles:
        // Simplest strategy: Delete all existing UserRoles and re-create.
        // Or smart diff. For MVP: Delete all and re-add if roles are provided.

        if (data.roles) {
            await prisma.userRole.deleteMany({ where: { userId: id } });
        }

        const user = await prisma.user.update({
            where: { id },
            data: {
                email: data.email,
                firstName: data.firstName,
                lastName: data.lastName,
                ...(data.roles ? {
                    roles: {
                        create: roleNames.map(name => ({
                            role: { connect: { name } }
                        }))
                    }
                } : {})
            },
            include: { roles: { include: { role: true } } }
        });
        return this.mapToDto(user);
    }

    async delete(id: string): Promise<void> {
        await prisma.user.delete({ where: { id } });
    }

    async findByEmail(email: string): Promise<UserDto | null> {
        const user = await prisma.user.findUnique({
            where: { email },
            include: { roles: { include: { role: true } } }
        });
        return user ? this.mapToDto(user) : null;
    }

    async findById(id: string): Promise<UserDto | null> {
        const user = await prisma.user.findUnique({
            where: { id },
            include: { roles: { include: { role: true } } }
        });
        return user ? this.mapToDto(user) : null;
    }

    async findAll(): Promise<UserDto[]> {
        const users = await prisma.user.findMany({
            include: { roles: { include: { role: true } } }
        });
        return users.map(u => this.mapToDto(u));
    }

    private mapToDto(user: any): UserDto {
        return {
            id: user.id,
            email: user.email,
            firstName: user.firstName || undefined,
            lastName: user.lastName || undefined,
            // Map UserRole[] -> role names string[]
            roles: user.roles.map((ur: any) => ur.role.name) as Role[],
            createdAt: user.createdAt.toISOString(),
            updatedAt: user.updatedAt.toISOString(),
        };
    }
}
