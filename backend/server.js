import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';

// Import routes
import authRoutes from './Routes/auth.js';
import studentRoutes from './Routes/students.js';
import recruiterRoutes from './Routes/recruiters.js';
import jobRoutes from './Routes/jobs.js';
import applicationRoutes from './Routes/applications.js';
import adminRoutes from './Routes/admin.js';

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/recruiters', recruiterRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/admin', adminRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🚀 SparkEmploy Backend is running!',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    endpoints: {
      auth: '/api/auth',
      students: '/api/students',
      recruiters: '/api/recruiters',
      jobs: '/api/jobs',
      applications: '/api/applications',
      admin: '/api/admin'
    }
  });
});

// Health check route
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
    database: 'Connected', // You can add DB connection check here
    uptime: process.uptime()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server error:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🎯 SparkEmploy Backend Server running on port ${PORT}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV}`);
  console.log(`🔗 MongoDB: ${process.env.MONGODB_URI}`);
  console.log(`👥 Client URL: ${process.env.CLIENT_URL}`);
  // Prefer provider-supplied external URL (Render sets RENDER_EXTERNAL_URL)
  const serverUrl = process.env.RENDER_EXTERNAL_URL || process.env.SERVER_URL || `http://localhost:${PORT}`;
  console.log(`📍 Server URL: ${serverUrl}`);
  console.log('\n📋 Available API Endpoints:');
  console.log('   🔐 Auth: /api/auth');
  console.log('   🎓 Students: /api/students');
  console.log('   💼 Recruiters: /api/recruiters');
  console.log('   📝 Jobs: /api/jobs');
  console.log('   📄 Applications: /api/applications');
  console.log('   ⚙  Admin: /api/admin');
});
