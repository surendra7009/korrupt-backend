import { Request, Response, NextFunction } from 'express';
import { AppError } from '../../core/errors/globalErrorHandler';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return next(new AppError('No token provided', 401));
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return next(new AppError('Invalid token format', 401));
    }

    try {
        // Mock verify
        const decoded = JSON.parse(Buffer.from(token, 'base64').toString('ascii'));
        (req as any).user = decoded;
        next();
    } catch (e) {
        next(new AppError('Invalid token', 401));
    }
};

export const requireRole = (roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = (req as any).user;
        if (!user || !user.roles.some((r: string) => roles.includes(r))) {
            return next(new AppError('Insufficient permissions', 403));
        }
        next();
    };
};
