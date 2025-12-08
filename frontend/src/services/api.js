import axios from 'axios';

// Use Vite environment variable for API base URL in production
// Set VITE_API_BASE_URL to e.g. https://your-backend.onrender.com
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
  ? `${import.meta.env.VITE_API_BASE_URL.replace(/\/$/, '')}/api`
  : 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  registerStudent: (data) => api.post('/auth/register/student', data),
  registerRecruiter: (data) => api.post('/auth/register/recruiter', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me'),
};

// Student API
export const studentAPI = {
  getProfile: () => api.get('/students/profile'),
  updateProfile: (data) => api.put('/students/profile', data),
  getApplications: () => api.get('/students/applications'),
  getApplicationStats: () => api.get('/students/applications/stats'),
  getRecommendedJobs: () => api.get('/students/jobs/recommended'),
};

// Jobs API
export const jobsAPI = {
  getJobs: (params = {}) => api.get('/jobs', { params }),
  getJob: (id) => api.get(`/jobs/${id}`),
  createJob: (data) => api.post('/jobs', data),
  updateJob: (id, data) => api.put(`/jobs/${id}`, data),
  deleteJob: (id) => api.delete(`/jobs/${id}`),
};

// Applications API
export const applicationsAPI = {
  applyForJob: (data) => api.post('/applications', data),
  getApplication: (id) => api.get(`/applications/${id}`),
  getJobApplications: (jobId) => api.get(`/applications/job/${jobId}`),
  updateApplicationStatus: (applicationId, data) => 
    api.put(`/applications/${applicationId}/status`, data),
};

// Recruiter API
export const recruiterAPI = {
  getProfile: () => api.get('/recruiters/profile'),
  updateProfile: (data) => api.put('/recruiters/profile', data),
  getStats: () => api.get('/recruiters/stats'),
  getJobs: () => api.get('/recruiters/jobs'),
};

// Admin API
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (params = {}) => api.get('/admin/users', { params }),
  verifyRecruiter: (recruiterId) => api.patch(`/admin/recruiters/${recruiterId}/verify`),
  toggleUserStatus: (userId) => api.patch(`/admin/users/${userId}/status`),
  getJobs: (params = {}) => api.get('/admin/jobs', { params }),
  toggleJobStatus: (jobId) => api.patch(`/admin/jobs/${jobId}/status`),
};

export default api;