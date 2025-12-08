import express from 'express';
import {
  getRecruiterProfile,
  updateRecruiterProfile,
  getRecruiterStats,
  getRecruiterJobs
} from '../controllers/recruiterController.js';
import { auth, requireRole } from '../middleware/auth.js';

const router = express.Router();

// All routes require recruiter role
router.use(auth, requireRole(['recruiter']));

// Profile routes
router.get('/profile', getRecruiterProfile);
router.put('/profile', updateRecruiterProfile);

// Stats and jobs
router.get('/stats', getRecruiterStats);
router.get('/jobs', getRecruiterJobs);

export default router;