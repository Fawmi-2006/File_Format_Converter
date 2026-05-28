// Files Controller — MatrixConvert
import path from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';
import { PrismaClient } from '@prisma/client';
import QRCode from 'qrcode';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const prisma = new PrismaClient();

export async function previewFile(req, res, next) {
  try {
    const conversion = await prisma.conversion.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!conversion) return res.status(404).json({ error: 'File not found.' });

    const filePath = conversion.convertedPath || conversion.originalPath;
    if (!filePath || !existsSync(filePath)) {
      return res.status(410).json({ error: 'File not available.' });
    }

    res.sendFile(path.resolve(filePath));
  } catch (err) { next(err); }
}

export function serveFile(req, res, next) {
  const filename = path.basename(req.params.filename); // Sanitize
  const convertedDir = path.resolve(process.env.CONVERTED_DIR || '../converted');
  const filePath = path.join(convertedDir, filename);

  if (!existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found.' });
  }

  res.sendFile(filePath);
}

export async function generateQR(req, res, next) {
  try {
    const { text, size = 300, format = 'png' } = req.body;
    if (!text) return res.status(400).json({ error: 'Text is required.' });
    if (text.length > 2000) return res.status(400).json({ error: 'Text too long (max 2000 chars).' });

    const qrBuffer = await QRCode.toBuffer(text, {
      width: Math.min(parseInt(size) || 300, 1000),
      type: 'png',
      color: { dark: '#00d4ff', light: '#000000' },
    });

    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Content-Disposition', 'attachment; filename="qrcode.png"');
    res.send(qrBuffer);
  } catch (err) { next(err); }
}
