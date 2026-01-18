
import { Request, Response } from 'express';

export interface IStorageProvider {
    upload(file: Express.Multer.File): Promise<string>; // Returns URL/Path
    delete(path: string): Promise<void>;
}
