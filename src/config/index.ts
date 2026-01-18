
import { z } from 'zod';
import dotenv from 'dotenv';

// Load env vars
dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.string().default('3000').transform((val) => parseInt(val, 10)),
    DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
    OPENAI_API_KEY: z.string().optional(), // Optional for now
    JWT_SECRET: z.string().default('supersecret'),
    CORS_ORIGIN: z.string().default('*'),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
    console.error('❌ Invalid environment variables:', _env.error.format());
    process.exit(1);
}

export const config = {
    env: _env.data.NODE_ENV,
    port: _env.data.PORT,
    dbUrl: _env.data.DATABASE_URL,
    openaiApiKey: _env.data.OPENAI_API_KEY,
    jwtSecret: _env.data.JWT_SECRET,
    corsOrigin: _env.data.CORS_ORIGIN,
    isDev: _env.data.NODE_ENV === 'development',
    isProd: _env.data.NODE_ENV === 'production',
};
