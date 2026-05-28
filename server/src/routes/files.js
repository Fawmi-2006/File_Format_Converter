// Files Routes — MatrixConvert
import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { serveFile, generateQR, previewFile } from '../controllers/files.controller.js';

const router = Router();

router.get('/preview/:id', authenticate, previewFile);
router.get('/serve/:filename', serveFile);
router.post('/qr', generateQR);

export default router;
