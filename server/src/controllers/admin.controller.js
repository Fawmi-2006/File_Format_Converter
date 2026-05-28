// Admin Controller — MatrixConvert
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getAllUsers(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const skip = (page - 1) * limit;
    const search = req.query.search || '';

    const where = search
      ? { OR: [{ email: { contains: search } }, { username: { contains: search } }] }
      : {};

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: { id: true, username: true, email: true, role: true, isActive: true, createdAt: true, _count: { select: { conversions: true } } },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.user.count({ where }),
    ]);

    res.json({ users, total, page, pages: Math.ceil(total / limit) });
  } catch (err) { next(err); }
}

export async function getAdminStats(req, res, next) {
  try {
    const [totalUsers, totalConversions, completedConversions, activeToday] = await Promise.all([
      prisma.user.count(),
      prisma.conversion.count(),
      prisma.conversion.count({ where: { status: 'completed' } }),
      prisma.conversion.count({
        where: { createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
      }),
    ]);

    // Conversions per day last 7 days
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentConversions = await prisma.conversion.findMany({
      where: { createdAt: { gte: weekAgo } },
      select: { createdAt: true, status: true },
    });

    // Top formats
    const topFormats = await prisma.conversion.groupBy({
      by: ['sourceFormat', 'targetFormat'],
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
      take: 10,
    });

    res.json({
      stats: {
        totalUsers,
        totalConversions,
        completedConversions,
        activeToday,
        successRate: totalConversions > 0
          ? Math.round((completedConversions / totalConversions) * 100)
          : 0,
        topFormats: topFormats.map(f => ({
          from: f.sourceFormat,
          to: f.targetFormat,
          count: f._count.id,
        })),
        recentActivity: recentConversions.length,
      },
    });
  } catch (err) { next(err); }
}

export async function deleteUser(req, res, next) {
  try {
    const { id } = req.params;
    if (id === req.user.id) {
      return res.status(400).json({ error: 'Cannot delete your own account via admin panel.' });
    }
    await prisma.user.delete({ where: { id } });
    res.json({ message: 'User deleted.' });
  } catch (err) { next(err); }
}

export async function toggleUserActive(req, res, next) {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return res.status(404).json({ error: 'User not found.' });

    const updated = await prisma.user.update({
      where: { id },
      data: { isActive: !user.isActive },
      select: { id: true, isActive: true },
    });
    res.json({ user: updated });
  } catch (err) { next(err); }
}

export async function getAllConversions(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const skip = (page - 1) * limit;

    const [conversions, total] = await Promise.all([
      prisma.conversion.findMany({
        include: { user: { select: { username: true, email: true } } },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.conversion.count(),
    ]);

    res.json({ conversions, total, page, pages: Math.ceil(total / limit) });
  } catch (err) { next(err); }
}

export async function getActivityLogs(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 50, 200);
    const skip = (page - 1) * limit;

    const [logs, total] = await Promise.all([
      prisma.activityLog.findMany({
        include: { user: { select: { username: true } } },
        orderBy: { timestamp: 'desc' },
        skip,
        take: limit,
      }),
      prisma.activityLog.count(),
    ]);

    res.json({ logs, total, page, pages: Math.ceil(total / limit) });
  } catch (err) { next(err); }
}

export async function getSystemSettings(req, res, next) {
  try {
    const settings = await prisma.systemSetting.findMany();
    res.json({ settings });
  } catch (err) { next(err); }
}

export async function updateSystemSetting(req, res, next) {
  try {
    const { key } = req.params;
    const { value } = req.body;
    const setting = await prisma.systemSetting.upsert({
      where: { key },
      update: { value: String(value) },
      create: { key, value: String(value) },
    });
    res.json({ setting });
  } catch (err) { next(err); }
}
