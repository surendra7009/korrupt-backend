
import rateLimit from 'express-rate-limit';

export const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: {
        success: false,
        error: 'Too many requests, please try again later.'
    }
});

export const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000, // Higher limit for authenticated API calls
    standardHeaders: true,
    legacyHeaders: false,
    validate: false, // Disable validation for custom keyGenerator
    keyGenerator: (req: any) => {
        // If user is authenticated use their ID, otherwise IP
        return req.user?.id || req.ip || 'anonymous';
    }
});

export const authLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // Limit 5 login attempts per hour per IP
    message: {
        success: false,
        error: 'Too many login attempts, please try again in an hour.'
    }
});
