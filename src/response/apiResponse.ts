import { Response } from 'express';
import { ApiResponse } from '@modular/contracts';

export const sendResponse = <T>(res: Response, data: T, statusCode = 200, message = 'Success') => {
    const response: ApiResponse<T> = {
        success: true,
        data,
        timestamp: new Date().toISOString(),
    };
    res.status(statusCode).json(response);
};

export const sendError = (res: Response, message: string, statusCode = 400, code = 'ERROR', details?: any) => {
    const response: ApiResponse = {
        success: false,
        error: {
            code,
            message,
            details,
        },
        timestamp: new Date().toISOString(),
    };
    res.status(statusCode).json(response);
};
