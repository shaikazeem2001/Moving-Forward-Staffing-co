import { Router } from 'express';
import healthRoutes from './health.routes.js';
import assessmentRoutes from './assessment.routes.js';

const router = Router();
router.use('/health', healthRoutes);
router.use('/assessment', assessmentRoutes);

export default router;
