// Prisma Seed — MatrixConvert
// Run: node prisma/seed.js

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { randomBytes } from 'crypto';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding MatrixConvert database...');

  // Admin user
  const adminPasswordHash = await bcrypt.hash('Admin@MatrixConvert1', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@matrixconvert.io' },
    update: {},
    create: {
      username: 'admin',
      email: 'admin@matrixconvert.io',
      passwordHash: adminPasswordHash,
      role: 'admin',
    },
  });
  console.log(`✅ Admin user: ${admin.email}`);

  // Demo user
  const demoPasswordHash = await bcrypt.hash('Demo@MatrixConvert1', 12);
  const demo = await prisma.user.upsert({
    where: { email: 'demo@matrixconvert.io' },
    update: {},
    create: {
      username: 'demo_user',
      email: 'demo@matrixconvert.io',
      passwordHash: demoPasswordHash,
      role: 'user',
    },
  });
  console.log(`✅ Demo user: ${demo.email}`);

  // System settings
  const settings = [
    { key: 'max_file_size_mb', value: '100' },
    { key: 'max_conversions_per_day', value: '50' },
    { key: 'file_retention_hours', value: '24' },
    { key: 'maintenance_mode', value: 'false' },
    { key: 'allow_guest_conversions', value: 'true' },
    { key: 'max_batch_size', value: '10' },
  ];

  for (const s of settings) {
    await prisma.systemSetting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }
  console.log(`✅ System settings seeded`);

  // Demo favorite conversions
  const favorites = [
    { userId: demo.id, sourceFormat: 'pdf', targetFormat: 'docx', label: 'PDF to Word' },
    { userId: demo.id, sourceFormat: 'jpg', targetFormat: 'png', label: 'JPG to PNG' },
    { userId: demo.id, sourceFormat: 'mp4', targetFormat: 'mp3', label: 'Video to Audio' },
  ];

  for (const fav of favorites) {
    await prisma.favoriteConversion.upsert({
      where: { userId_sourceFormat_targetFormat: { userId: fav.userId, sourceFormat: fav.sourceFormat, targetFormat: fav.targetFormat } },
      update: {},
      create: fav,
    });
  }
  console.log(`✅ Favorite conversions seeded`);

  // Demo API key
  const apiKey = await prisma.apiKey.create({
    data: {
      userId: demo.id,
      key: `mc_${randomBytes(24).toString('hex')}`,
      label: 'Demo API Key',
    },
  }).catch(() => null);
  if (apiKey) console.log(`✅ Demo API key created`);

  // Activity logs
  await prisma.activityLog.createMany({
    data: [
      { userId: admin.id, action: 'system_seed', details: JSON.stringify({ message: 'Database seeded' }) },
      { userId: demo.id, action: 'account_created', details: JSON.stringify({ role: 'user' }) },
    ],
  });

  console.log('\n🚀 Seeding complete!');
  console.log('\nDefault credentials:');
  console.log('  Admin → admin@matrixconvert.io / Admin@MatrixConvert1');
  console.log('  Demo  → demo@matrixconvert.io  / Demo@MatrixConvert1');
}

main()
  .catch((e) => { console.error('❌ Seed failed:', e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
