import express from 'express';
import { handleGetAnalytics, handleGetAdminAnalytics } from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/analytics', handleGetAnalytics);
router.get('/admin/analytics', handleGetAdminAnalytics);

export default router;
