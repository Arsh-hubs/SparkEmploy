import express from 'express';
import {
  createJob,
  getJobs,
  getJob,
  updateJob,
  deleteJob
} from '../controllers/jobController.js';
import { auth, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getJobs);
router.get('/:id', getJob);

// Protected routes
router.use(auth);

// Recruiter-only routes
router.post('/', requireRole(['recruiter']), createJob);
router.put('/:id', requireRole(['recruiter']), updateJob);
router.delete('/:id', requireRole(['recruiter']), deleteJob);

export default router;