import express from 'express';
import {
  applyForJob,
  getJobApplications,
  updateApplicationStatus,
  getApplication
} from '../controllers/applicationController.js';
import { auth, requireRole } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(auth);

// Student routes
router.post('/', requireRole(['student']), applyForJob);
router.get('/:id', getApplication);

// Recruiter routes
router.get('/job/:jobId', requireRole(['recruiter']), getJobApplications);
router.put('/:applicationId/status', requireRole(['recruiter']), updateApplicationStatus);

export default router;