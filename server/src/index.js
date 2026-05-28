// MatrixConvert — Server Entry Point
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import cron from 'node-cron';
import path from 'path';
import { fileURLToPath } from 'url';

import { logger } from './utils/logger.js';
import { globalRateLimiter } from './middleware/rateLimit.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';
import { setupWebSocket } from './utils/websocket.js';
import { cleanupExpiredFiles } from './utils/cleanup.js';

// Routes
import authRoutes from './routes/auth.js';
import conversionRoutes from './routes/conversions.js';
import userRoutes from './routes/users.js';
import adminRoutes from './routes/admin.js';
import fileRoutes from './routes/files.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3001;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

const app = express();
const httpServer = createServer(app);

// ─── Security Middleware ────────────────────────────────────────────────────
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: false, // Configured separately if needed
}));

app.use(cors({
  origin: [CLIENT_URL, 'http://localhost:5173', 'http://localhost:4173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-API-Key'],
}));

// ─── Request Parsing ────────────────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ─── Logging ────────────────────────────────────────────────────────────────
app.use(morgan('combined', {
  stream: { write: (msg) => logger.http(msg.trim()) },
}));

// ─── Rate Limiting ──────────────────────────────────────────────────────────
app.use('/api/', globalRateLimiter);

// ─── Static File Serving ────────────────────────────────────────────────────
const uploadsDir = path.resolve(__dirname, '../../uploads');
const convertedDir = path.resolve(__dirname, '../../converted');
app.use('/uploads', express.static(uploadsDir));
app.use('/converted', express.static(convertedDir));

// ─── API Routes ──────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/conversions', conversionRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/files', fileRoutes);

// ─── Health Check ───────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    environment: process.env.NODE_ENV,
  });
});

// ─── WebSocket Setup ────────────────────────────────────────────────────────
const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
setupWebSocket(wss);

// ─── Error Handling ─────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Cron Jobs ──────────────────────────────────────────────────────────────
// Run file cleanup every hour
cron.schedule('0 * * * *', async () => {
  logger.info('🧹 Running scheduled file cleanup...');
  await cleanupExpiredFiles();
});

// ─── Start Server ───────────────────────────────────────────────────────────
httpServer.listen(PORT, () => {
  logger.info(`🚀 MatrixConvert server running on port ${PORT}`);
  logger.info(`🌐 CORS origin: ${CLIENT_URL}`);
  logger.info(`📡 WebSocket: ws://localhost:${PORT}/ws`);
  logger.info(`🗄️  Database: ${process.env.DATABASE_URL}`);
});

// ─── Graceful Shutdown ──────────────────────────────────────────────────────
const shutdown = (signal) => {
  logger.info(`${signal} received — shutting down gracefully...`);
  httpServer.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  process.exit(1);
});
process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled Rejection:', reason);
});

export { wss };
