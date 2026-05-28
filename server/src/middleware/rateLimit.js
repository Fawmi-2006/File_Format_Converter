// Rate Limiting Middleware — MatrixConvert
import rateLimit from 'express-rate-limit';

const windowMs = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000');  // 15 min
const max = parseInt(process.env.RATE_LIMIT_MAX || '100');

/** Global API rate limiter */
export const globalRateLimiter = rateLimit({
  windowMs,
  max,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests — please slow down and try again later.' },
  skip: (req) => req.path === '/health',
});

/** Strict limiter for auth endpoints */
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 10,
  message: { error: 'Too many auth attempts — please wait 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});

/** Conversion endpoint limiter */
export const conversionRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 min
  max: 20,
  message: { error: 'Too many conversion requests — please wait.' },
  standardHeaders: true,
  legacyHeaders: false,
});
