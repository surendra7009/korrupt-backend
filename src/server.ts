import express from 'express';
import cors from 'cors';
import 'dotenv/config';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'KORRUPT Backend API', version: '1.0.0' });
});

// API Routes placeholder
app.get('/api', (req, res) => {
    res.json({
        message: 'KORRUPT API',
        endpoints: [
            '/health',
            '/api/products',
            '/api/drops',
        ]
    });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`✓ KORRUPT Backend running on http://localhost:${PORT}`);
    console.log(`✓ Health check: http://localhost:${PORT}/health`);
});
