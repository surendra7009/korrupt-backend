import { Request, Response, NextFunction } from 'express';
import { sendError } from '../response/apiResponse';

export class AppError extends Error {
    statusCode: number;
    code: string;

    constructor(message: string, statusCode = 400, code = 'APP_ERROR') {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
    }
}

export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error('[GlobalErrorHandler]', err);

    if (err instanceof AppError) {
        return sendError(res, err.message, err.statusCode, err.code);
    }

    return sendError(res, 'Internal Server Error', 500, 'INTERNAL_SERVER_ERROR', process.env.NODE_ENV === 'development' ? err : undefined);
};
