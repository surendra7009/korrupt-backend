import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { getRegisteredModules } from './moduleLoader';
import { globalErrorHandler } from '../errors/globalErrorHandler';
import { globalLimiter } from '../security/rateLimit';
import { requestId } from '../middlewares/requestId';
import { requestLogger } from '../middlewares/requestLogger';
import { config } from '../config';
import { logger } from '../logger';

export const createApp = async (): Promise<Express> => {
    const app = express();

    // Middleware
    app.use(requestId);
    app.use(requestLogger);

    app.use(helmet({
        contentSecurityPolicy: false,
        crossOriginEmbedderPolicy: false,
        xFrameOptions: false
    }));
    app.use(cors({ origin: config.corsOrigin }));
    app.use(express.json());

    // Rate Limiting
    app.use(globalLimiter);

    // Load Modules
    const modules = getRegisteredModules();
    for (const mod of modules) {
        logger.info(`Mounting module ${mod.name} at ${mod.path}`);
        app.use(mod.path, mod.routes);
        if (mod.onRegister) {
            await mod.onRegister(app);
        }
    }

    // Health Check
    app.get('/health', (req, res) => {
        res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    // Global Error Handler
    app.use(globalErrorHandler);

    return app;
};
