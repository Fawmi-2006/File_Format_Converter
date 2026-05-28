// File Cleanup Utility — MatrixConvert
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { PrismaClient } from '@prisma/client';
import { logger } from './logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const prisma = new PrismaClient();

const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR || '../uploads');
const CONVERTED_DIR = path.resolve(process.env.CONVERTED_DIR || '../converted');
const RETENTION_HOURS = parseInt(process.env.FILE_RETENTION_HOURS || '24');

/**
 * Delete expired conversions and their associated files
 */
export async function cleanupExpiredFiles() {
  const cutoff = new Date(Date.now() - RETENTION_HOURS * 60 * 60 * 1000);

  try {
    // Find expired conversions
    const expired = await prisma.conversion.findMany({
      where: {
        createdAt: { lt: cutoff },
        status: { in: ['completed', 'failed'] },
      },
      select: { id: true, originalPath: true, convertedPath: true },
    });

    let deletedCount = 0;
    let errorCount = 0;

    for (const conv of expired) {
      try {
        // Delete original file
        if (conv.originalPath) {
          await fs.unlink(conv.originalPath).catch(() => {});
        }
        // Delete converted file
        if (conv.convertedPath) {
          await fs.unlink(conv.convertedPath).catch(() => {});
        }
        deletedCount++;
      } catch (err) {
        errorCount++;
        logger.warn(`Failed to delete files for conversion ${conv.id}:`, err.message);
      }
    }

    // Remove expired DB records
    if (expired.length > 0) {
      await prisma.conversion.deleteMany({
        where: { id: { in: expired.map(c => c.id) } },
      });
    }

    // Clean orphaned files from uploads dir
    await cleanOrphanedFiles(UPLOAD_DIR);
    await cleanOrphanedFiles(CONVERTED_DIR);

    logger.info(`Cleanup complete: ${deletedCount} deleted, ${errorCount} errors`);
  } catch (err) {
    logger.error('Cleanup error:', err);
  }
}

/**
 * Remove files older than retention period not tracked in DB
 */
async function cleanOrphanedFiles(dir) {
  try {
    const files = await fs.readdir(dir);
    const cutoff = Date.now() - RETENTION_HOURS * 60 * 60 * 1000;

    for (const file of files) {
      if (file === '.gitkeep') continue;
      const filePath = path.join(dir, file);
      try {
        const stat = await fs.stat(filePath);
        if (stat.mtimeMs < cutoff) {
          await fs.unlink(filePath);
          logger.debug(`Deleted orphaned file: ${file}`);
        }
      } catch {}
    }
  } catch (err) {
    logger.warn(`Could not clean directory ${dir}:`, err.message);
  }
}

/**
 * Ensure upload/converted directories exist
 */
export async function ensureDirectories() {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.mkdir(CONVERTED_DIR, { recursive: true });
  logger.info(`Directories ready: ${UPLOAD_DIR}, ${CONVERTED_DIR}`);
}
