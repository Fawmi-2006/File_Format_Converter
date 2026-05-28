// Conversion Controller — MatrixConvert
import path from 'path';
import { fileURLToPath } from 'url';
import { PrismaClient } from '@prisma/client';
import { createReadStream, existsSync } from 'fs';
import { unlink } from 'fs/promises';
import { ConversionService } from '../services/conversion.service.js';
import { emitConversionUpdate } from '../utils/websocket.js';
import { CONVERSION_MAP, FORMAT_CATEGORIES } from '../utils/formats.js';
import { logger } from '../utils/logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const prisma = new PrismaClient();
const conversionService = new ConversionService();

export async function uploadAndConvert(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }

    const { targetFormat, options: optionsStr } = req.body;
    if (!targetFormat) {
      return res.status(400).json({ error: 'targetFormat is required.' });
    }

    const originalExt = path.extname(req.file.originalname).toLowerCase().replace('.', '');
    const options = optionsStr ? JSON.parse(optionsStr) : {};

    // Create conversion record
    const conversion = await prisma.conversion.create({
      data: {
        userId: req.user?.id || null,
        originalFileName: req.file.originalname,
        originalPath: req.file.path,
        sourceFormat: originalExt,
        targetFormat: targetFormat.toLowerCase(),
        fileSize: req.file.size,
        status: 'processing',
        options: JSON.stringify(options),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });

    // Emit processing start
    if (req.user?.id) {
      emitConversionUpdate(req.user.id, conversion.id, 'processing');
    }

    // Return immediately with conversion ID for polling/WS
    res.status(202).json({ conversion: { id: conversion.id, status: 'processing' } });

    // Perform conversion asynchronously
    conversionService.convert(conversion, options)
      .then(async (result) => {
        await prisma.conversion.update({
          where: { id: conversion.id },
          data: {
            status: 'completed',
            convertedFileName: result.fileName,
            convertedPath: result.filePath,
            convertedSize: result.fileSize,
          },
        });
        if (req.user?.id) {
          emitConversionUpdate(req.user.id, conversion.id, 'completed', {
            downloadUrl: `/api/conversions/${conversion.id}/download`,
            convertedFileName: result.fileName,
          });
        }
        logger.info(`Conversion ${conversion.id} completed`);
      })
      .catch(async (err) => {
        await prisma.conversion.update({
          where: { id: conversion.id },
          data: { status: 'failed', errorMessage: err.message },
        });
        if (req.user?.id) {
          emitConversionUpdate(req.user.id, conversion.id, 'failed', { error: err.message });
        }
        logger.error(`Conversion ${conversion.id} failed:`, err.message);
      });

  } catch (err) { next(err); }
}

export async function getConversions(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const skip = (page - 1) * limit;
    const status = req.query.status;

    const where = { userId: req.user.id, ...(status ? { status } : {}) };

    const [conversions, total] = await Promise.all([
      prisma.conversion.findMany({ where, orderBy: { createdAt: 'desc' }, skip, take: limit }),
      prisma.conversion.count({ where }),
    ]);

    res.json({ conversions, total, page, pages: Math.ceil(total / limit) });
  } catch (err) { next(err); }
}

export async function getConversion(req, res, next) {
  try {
    const conversion = await prisma.conversion.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!conversion) return res.status(404).json({ error: 'Conversion not found.' });
    res.json({ conversion });
  } catch (err) { next(err); }
}

export async function downloadConversion(req, res, next) {
  try {
    const query = req.user
      ? { id: req.params.id, userId: req.user.id }
      : { id: req.params.id };

    const conversion = await prisma.conversion.findFirst({ where: query });
    if (!conversion || conversion.status !== 'completed') {
      return res.status(404).json({ error: 'Conversion not found or not complete.' });
    }
    if (!conversion.convertedPath || !existsSync(conversion.convertedPath)) {
      return res.status(410).json({ error: 'Converted file has expired or been deleted.' });
    }

    await prisma.conversion.update({
      where: { id: conversion.id },
      data: { downloadCount: { increment: 1 } },
    });

    res.setHeader('Content-Disposition', `attachment; filename="${conversion.convertedFileName}"`);
    res.setHeader('Content-Type', 'application/octet-stream');
    createReadStream(conversion.convertedPath).pipe(res);
  } catch (err) { next(err); }
}

export async function deleteConversion(req, res, next) {
  try {
    const conversion = await prisma.conversion.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!conversion) return res.status(404).json({ error: 'Conversion not found.' });

    // Delete files
    if (conversion.originalPath) await unlink(conversion.originalPath).catch(() => {});
    if (conversion.convertedPath) await unlink(conversion.convertedPath).catch(() => {});

    await prisma.conversion.delete({ where: { id: conversion.id } });
    res.json({ message: 'Conversion deleted.' });
  } catch (err) { next(err); }
}

export async function batchConvert(req, res, next) {
  try {
    const files = req.files;
    const { targetFormat, options: optionsStr } = req.body;

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded.' });
    }
    if (!targetFormat) {
      return res.status(400).json({ error: 'targetFormat is required.' });
    }

    const options = optionsStr ? JSON.parse(optionsStr) : {};
    const conversions = [];

    for (const file of files) {
      const originalExt = path.extname(file.originalname).toLowerCase().replace('.', '');
      const conv = await prisma.conversion.create({
        data: {
          userId: req.user.id,
          originalFileName: file.originalname,
          originalPath: file.path,
          sourceFormat: originalExt,
          targetFormat: targetFormat.toLowerCase(),
          fileSize: file.size,
          status: 'processing',
          options: JSON.stringify(options),
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
      });
      conversions.push(conv);
    }

    // Process batch asynchronously
    for (const [i, file] of files.entries()) {
      const conv = conversions[i];
      conversionService.convert(conv, options)
        .then(async (result) => {
          await prisma.conversion.update({
            where: { id: conv.id },
            data: { status: 'completed', convertedFileName: result.fileName, convertedPath: result.filePath, convertedSize: result.fileSize },
          });
          emitConversionUpdate(req.user.id, conv.id, 'completed', { downloadUrl: `/api/conversions/${conv.id}/download` });
        })
        .catch(async (err) => {
          await prisma.conversion.update({ where: { id: conv.id }, data: { status: 'failed', errorMessage: err.message } });
          emitConversionUpdate(req.user.id, conv.id, 'failed', { error: err.message });
        });
    }

    res.status(202).json({ conversions: conversions.map(c => ({ id: c.id, status: c.status, fileName: c.originalFileName })) });
  } catch (err) { next(err); }
}

export async function retryConversion(req, res, next) {
  try {
    const conversion = await prisma.conversion.findFirst({
      where: { id: req.params.id, userId: req.user.id, status: 'failed' },
    });
    if (!conversion) return res.status(404).json({ error: 'Failed conversion not found.' });

    await prisma.conversion.update({ where: { id: conversion.id }, data: { status: 'processing', errorMessage: null } });

    conversionService.convert(conversion, JSON.parse(conversion.options || '{}'))
      .then(async (result) => {
        await prisma.conversion.update({ where: { id: conversion.id }, data: { status: 'completed', convertedFileName: result.fileName, convertedPath: result.filePath, convertedSize: result.fileSize } });
        emitConversionUpdate(req.user.id, conversion.id, 'completed');
      })
      .catch(async (err) => {
        await prisma.conversion.update({ where: { id: conversion.id }, data: { status: 'failed', errorMessage: err.message } });
        emitConversionUpdate(req.user.id, conversion.id, 'failed', { error: err.message });
      });

    res.json({ message: 'Conversion retry started.', id: conversion.id });
  } catch (err) { next(err); }
}

export function getConversionFormats(req, res) {
  const formats = Object.entries(CONVERSION_MAP).map(([key, val]) => {
    const [from, to] = key.split('->');
    return { from, to, name: val.name };
  });
  res.json({ formats, categories: FORMAT_CATEGORIES });
}
