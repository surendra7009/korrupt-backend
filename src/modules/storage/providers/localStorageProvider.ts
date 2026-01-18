
import { IStorageProvider } from '../storageProvider';
import * as fs from 'fs';
import * as path from 'path';

export class LocalStorageProvider implements IStorageProvider {
    private uploadDir: string;
    private baseUrl: string;

    constructor(uploadDir: string = 'uploads', baseUrl: string = 'http://localhost:3000/uploads') {
        this.uploadDir = path.resolve(process.cwd(), uploadDir);
        this.baseUrl = baseUrl;
        if (!fs.existsSync(this.uploadDir)) {
            fs.mkdirSync(this.uploadDir, { recursive: true });
        }
    }

    async upload(file: Express.Multer.File): Promise<string> {
        // Multer with DiskStorage already saves the file, we just return the URL.
        // If using MemoryStorage, we would write buffer here.
        // Assuming we use DiskStorage in the controller/route setup.

        return `${this.baseUrl}/${file.filename}`;
    }

    async delete(filePath: string): Promise<void> {
        // Extract filename from URL or path
        const filename = filePath.split('/').pop();
        if (filename) {
            const absolutePath = path.join(this.uploadDir, filename);
            if (fs.existsSync(absolutePath)) {
                fs.unlinkSync(absolutePath);
            }
        }
    }
}
