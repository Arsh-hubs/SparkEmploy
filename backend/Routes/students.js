import express from 'express';
import {
  getStudentProfile,
  updateStudentProfile,
  getStudentApplications,
  getApplicationStats,
  getRecommendedJobs
} from '../controllers/studentController.js';
import { auth, requireRole } from '../middleware/auth.js';

const router = express.Router();

// All routes require student role
router.use(auth, requireRole(['student']));

// Profile routes
router.get('/profile', getStudentProfile);
router.put('/profile', updateStudentProfile);

// Application routes
router.get('/applications', getStudentApplications);
router.get('/applications/stats', getApplicationStats);

// Job routes
router.get('/jobs/recommended', getRecommendedJobs);

export default router;