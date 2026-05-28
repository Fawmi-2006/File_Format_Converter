// User Routes — MatrixConvert
import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  getProfile,
  updateProfile,
  changePassword,
  getUserStats,
  getFavorites,
  addFavorite,
  removeFavorite,
  getApiKeys,
  createApiKey,
  revokeApiKey,
  getActivityLog,
} from '../controllers/user.controller.js';

const router = Router();

router.use(authenticate);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/password', changePassword);
router.get('/stats', getUserStats);

router.get('/favorites', getFavorites);
router.post('/favorites', addFavorite);
router.delete('/favorites/:id', removeFavorite);

router.get('/api-keys', getApiKeys);
router.post('/api-keys', createApiKey);
router.delete('/api-keys/:id', revokeApiKey);

router.get('/activity', getActivityLog);

export default router;
