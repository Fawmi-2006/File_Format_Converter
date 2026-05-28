// Conversion Routes — MatrixConvert
import { Router } from 'express';
import { authenticate, optionalAuth } from '../middleware/auth.js';
import { conversionRateLimiter } from '../middleware/rateLimit.js';
import { uploadSingle, uploadMultiple } from '../middleware/upload.js';
import {
  uploadAndConvert,
  getConversions,
  getConversion,
  downloadConversion,
  deleteConversion,
  batchConvert,
  getConversionFormats,
  retryConversion,
} from '../controllers/conversion.controller.js';

const router = Router();

// Public
router.get('/formats', getConversionFormats);

// Single file conversion (optional auth — guests can convert)
router.post('/upload', conversionRateLimiter, optionalAuth, uploadSingle, uploadAndConvert);

// Batch conversion
router.post('/batch', conversionRateLimiter, authenticate, uploadMultiple, batchConvert);

// Authenticated
router.get('/', authenticate, getConversions);
router.get('/:id', authenticate, getConversion);
router.get('/:id/download', optionalAuth, downloadConversion);
router.delete('/:id', authenticate, deleteConversion);
router.post('/:id/retry', authenticate, conversionRateLimiter, retryConversion);

export default router;
