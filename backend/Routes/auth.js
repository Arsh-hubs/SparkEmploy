import express from 'express';
import { 
  registerStudent, 
  registerRecruiter, 
  login, 
  getCurrentUser 
} from '../controllers/authController.js';
import { auth } from '../middleware/auth.js';
import { 
  validateStudentRegistration, 
  validateRecruiterRegistration 
} from '../middleware/validation.js';

const router = express.Router();

// Public routes
// Unified register route that accepts role in body
router.post('/register', validateStudentRegistration, registerStudent);
router.post('/register/student', validateStudentRegistration, registerStudent);
router.post('/register/recruiter', validateRecruiterRegistration, registerRecruiter);
router.post('/login', login);

// Protected routes
router.get('/me', auth, getCurrentUser);

// Test route
router.get('/test', (req, res) => {
  res.json({
    success: true,
    message: 'Auth API is working!',
    timestamp: new Date().toISOString()
  });
});

export default router;