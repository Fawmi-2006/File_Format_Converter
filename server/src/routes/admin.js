// Admin Routes — MatrixConvert
import { Router } from 'express';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import {
  getAllUsers,
  getAdminStats,
  deleteUser,
  toggleUserActive,
  getAllConversions,
  getActivityLogs,
  getSystemSettings,
  updateSystemSetting,
} from '../controllers/admin.controller.js';

const router = Router();

router.use(authenticate, requireAdmin);

router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.patch('/users/:id/toggle-active', toggleUserActive);

router.get('/stats', getAdminStats);
router.get('/conversions', getAllConversions);
router.get('/logs', getActivityLogs);

router.get('/settings', getSystemSettings);
router.put('/settings/:key', updateSystemSetting);

export default router;
