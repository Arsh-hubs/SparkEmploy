import express from 'express';
import {
  getAdminStats,
  getAllUsers,
  verifyRecruiter,
  toggleUserStatus,
  getAllJobs,
  toggleJobStatus
} from '../controllers/adminController.js';
import { auth, requireRole } from '../middleware/auth.js';

const router = express.Router();

// All routes require admin role
router.use(auth, requireRole(['admin']));

// Dashboard stats
router.get('/stats', getAdminStats);

// User management
router.get('/users', getAllUsers);
router.patch('/recruiters/:recruiterId/verify', verifyRecruiter);
router.patch('/users/:userId/status', toggleUserStatus);

// Job management
router.get('/jobs', getAllJobs);
router.patch('/jobs/:jobId/status', toggleJobStatus);

export default router;