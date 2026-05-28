// User Controller — MatrixConvert
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { randomBytes } from 'crypto';

const prisma = new PrismaClient();

export async function getProfile(req, res, next) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, username: true, email: true, role: true, avatar: true, createdAt: true, updatedAt: true },
    });
    res.json({ user });
  } catch (err) { next(err); }
}

export async function updateProfile(req, res, next) {
  try {
    const { username, avatar } = req.body;
    const data = {};
    if (username) {
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
        return res.status(400).json({ error: 'Invalid username format.' });
      }
      data.username = username;
    }
    if (avatar !== undefined) data.avatar = avatar;

    const user = await prisma.user.update({
      where: { id: req.user.id },
      data,
      select: { id: true, username: true, email: true, role: true, avatar: true },
    });
    res.json({ user });
  } catch (err) { next(err); }
}

export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current and new password are required.' });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ error: 'New password must be at least 8 characters.' });
    }

    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) return res.status(400).json({ error: 'Current password is incorrect.' });

    const passwordHash = await bcrypt.hash(newPassword, 12);
    await prisma.user.update({ where: { id: req.user.id }, data: { passwordHash } });

    res.json({ message: 'Password changed successfully.' });
  } catch (err) { next(err); }
}

export async function getUserStats(req, res, next) {
  try {
    const userId = req.user.id;
    const [total, completed, failed, totalSize] = await Promise.all([
      prisma.conversion.count({ where: { userId } }),
      prisma.conversion.count({ where: { userId, status: 'completed' } }),
      prisma.conversion.count({ where: { userId, status: 'failed' } }),
      prisma.conversion.aggregate({ where: { userId }, _sum: { fileSize: true } }),
    ]);

    // Format breakdown
    const formatBreakdown = await prisma.conversion.groupBy({
      by: ['sourceFormat'],
      where: { userId },
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
      take: 10,
    });

    // Recent activity (last 7 days)
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentConversions = await prisma.conversion.count({
      where: { userId, createdAt: { gte: weekAgo } },
    });

    res.json({
      stats: {
        total,
        completed,
        failed,
        pending: total - completed - failed,
        successRate: total > 0 ? Math.round((completed / total) * 100) : 0,
        totalSizeMB: Math.round((totalSize._sum.fileSize || 0) / (1024 * 1024) * 100) / 100,
        recentConversions,
        formatBreakdown: formatBreakdown.map(f => ({ format: f.sourceFormat, count: f._count.id })),
      },
    });
  } catch (err) { next(err); }
}

export async function getFavorites(req, res, next) {
  try {
    const favorites = await prisma.favoriteConversion.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ favorites });
  } catch (err) { next(err); }
}

export async function addFavorite(req, res, next) {
  try {
    const { sourceFormat, targetFormat, label } = req.body;
    if (!sourceFormat || !targetFormat) {
      return res.status(400).json({ error: 'sourceFormat and targetFormat are required.' });
    }
    const fav = await prisma.favoriteConversion.create({
      data: { userId: req.user.id, sourceFormat, targetFormat, label },
    });
    res.status(201).json({ favorite: fav });
  } catch (err) { next(err); }
}

export async function removeFavorite(req, res, next) {
  try {
    await prisma.favoriteConversion.deleteMany({
      where: { id: req.params.id, userId: req.user.id },
    });
    res.json({ message: 'Favorite removed.' });
  } catch (err) { next(err); }
}

export async function getApiKeys(req, res, next) {
  try {
    const keys = await prisma.apiKey.findMany({
      where: { userId: req.user.id },
      select: { id: true, label: true, key: true, lastUsed: true, isActive: true, createdAt: true },
      orderBy: { createdAt: 'desc' },
    });
    // Mask key — show only first 8 and last 4 chars
    const masked = keys.map(k => ({ ...k, key: `${k.key.slice(0, 8)}...${k.key.slice(-4)}` }));
    res.json({ apiKeys: masked });
  } catch (err) { next(err); }
}

export async function createApiKey(req, res, next) {
  try {
    const { label } = req.body;
    const key = `mc_${randomBytes(32).toString('hex')}`;
    const apiKey = await prisma.apiKey.create({
      data: { userId: req.user.id, key, label },
    });
    // Return full key only once
    res.status(201).json({ apiKey: { ...apiKey, fullKey: key } });
  } catch (err) { next(err); }
}

export async function revokeApiKey(req, res, next) {
  try {
    await prisma.apiKey.updateMany({
      where: { id: req.params.id, userId: req.user.id },
      data: { isActive: false },
    });
    res.json({ message: 'API key revoked.' });
  } catch (err) { next(err); }
}

export async function getActivityLog(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const skip = (page - 1) * limit;

    const [logs, total] = await Promise.all([
      prisma.activityLog.findMany({
        where: { userId: req.user.id },
        orderBy: { timestamp: 'desc' },
        skip,
        take: limit,
      }),
      prisma.activityLog.count({ where: { userId: req.user.id } }),
    ]);

    res.json({ logs, total, page, pages: Math.ceil(total / limit) });
  } catch (err) { next(err); }
}
