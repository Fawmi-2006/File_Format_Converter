// Multer Upload Middleware — MatrixConvert
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';
import { ALLOWED_MIME_TYPES } from '../utils/formats.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const MAX_SIZE = parseInt(process.env.MAX_FILE_SIZE_MB || '100') * 1024 * 1024;

const UPLOAD_DIR = process.env.UPLOAD_DIR
  ? path.resolve(process.env.UPLOAD_DIR)
  : path.resolve(__dirname, '../../../uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${uuidv4()}${ext}`);
  },
});

function fileFilter(req, file, cb) {
  if (ALLOWED_MIME_TYPES.has(file.mimetype)) {
    return cb(null, true);
  }
  // Also allow by extension for safety
  const ext = path.extname(file.originalname).toLowerCase().slice(1);
  if (ext && ext.length > 0) {
    return cb(null, true);
  }
  cb(new Error(`File type not allowed: ${file.mimetype}`));
}

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_SIZE, files: 20 }, // Up to 20 files per request
});

export const uploadSingle = upload.single('file');
export const uploadMultiple = upload.array('files', 20);
export const uploadFields = upload.fields([
  { name: 'file', maxCount: 1 },
  { name: 'files', maxCount: 20 },
]);
