import { LoginRequest, RegisterRequest, AuthResponse } from '@modular/contracts';
import { userService } from '../user/userService';
import { AppError } from '../../core/errors/globalErrorHandler';
import * as crypto from 'crypto';

// Simple mock JWT implementation to avoid external dependencies for this demo
// In production use 'jsonwebtoken' package
const signToken = (payload: any) => {
    return Buffer.from(JSON.stringify(payload)).toString('base64');
};

export class AuthService {
    async login(data: LoginRequest): Promise<AuthResponse> {
        const user = await userService.findByEmail(data.email);
        if (!user) {
            throw new AppError('Invalid credentials', 401);
        }
        // In real app compare password hash

        const token = signToken({ id: user.id, email: user.email, roles: user.roles });
        return {
            token,
            user,
        };
    }

    async register(data: RegisterRequest): Promise<AuthResponse> {
        const user = await userService.createUser({
            email: data.email,
            password: data.password,
            firstName: data.firstName,
            lastName: data.lastName,
        });

        const token = signToken({ id: user.id, email: user.email, roles: user.roles });
        return {
            token,
            user,
        };
    }
}

export const authService = new AuthService();
