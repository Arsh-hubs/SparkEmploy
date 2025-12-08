import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import LoadingSpinner from './components/common/LoadingSpinner';
import ProtectedRoute from './components/common/ProtectedRoute';

// Public Pages
import LandingPage from './pages/LandingPage';
import StudentLogin from './pages/auth/StudentLogin';
import StudentRegister from './pages/auth/StudentRegister';
import RecruiterLogin from './pages/auth/RecruiterLogin';
import RecruiterRegister from './pages/auth/RecruiterRegister';
import AdminLogin from './pages/auth/AdminLogin';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfile from './pages/student/StudentProfile';

import StudentJobs from './pages/student/StudentJobs';
import JobDetails from './pages/student/JobDetails';
import StudentApplications from './pages/student/StudentApplications';
import Resume from './pages/student/Resume';

// Recruiter Pages
import RecruiterDashboard from './pages/recruiter/RecruiterDashboard';
import RecruiterProfile from './pages/recruiter/RecruiterProfile';
import PostJob from './pages/recruiter/PostJob';
import MyJobs from './pages/recruiter/MyJobs';
import JobApplications from './pages/recruiter/JobApplications';
import ApplicationDetail from './pages/recruiter/ApplicationDetail';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import Users from './pages/admin/Users';
import Jobs from './pages/admin/Jobs';
import Analytics from './pages/admin/Analytics';

// Public Route Component
const PublicRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner overlay />;
  }

  if (isAuthenticated && user) {
    const dashboardPath = `/${user.role}/dashboard`;
    return <Navigate to={dashboardPath} replace />;
  }

  return children;
};

const Layout = ({ children, showHeader = true, showFooter = true }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {showHeader && <Header />}
      <main className="flex-1">
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  );

};

function AppRoutes() {
  return (
   <Routes>
      {/* Public Routes with Full Layout */}
      <Route 
        path="/" 
        element={
          <PublicRoute>
            <Layout>
              <LandingPage />
            </Layout>
          </PublicRoute>
        } 
      />
  
       <Route 
        path="/student-login" 
        element={
          <PublicRoute>
            <Layout showFooter={false}>
              <StudentLogin />
            </Layout>
          </PublicRoute>
        } 
      />

        
      <Route 
        path="/student-register" 
        element={
          <PublicRoute>
            <Layout showFooter={false}>
              <StudentRegister />
            </Layout>
          </PublicRoute>
        } 
      />
      

       <Route 
        path="/recruiter-login" 
        element={
          <PublicRoute>
            <Layout showFooter={false}>
              <RecruiterLogin />
            </Layout>
          </PublicRoute>
        } 
      />
      <Route 
        path="/recruiter-register" 
        element={
          <PublicRoute>
            <Layout showFooter={false}>
              <RecruiterRegister />
            </Layout>
          </PublicRoute>
        } 
      />
      
        <Route 
          path="/admin-login" 
          element={
            <PublicRoute>
              <Layout showFooter={false}>
                <AdminLogin />
              </Layout>
            </PublicRoute>
          } 
        />

        {/* Student Routes */}
        <Route 
          path="/student/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/student/profile" 
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentProfile />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/student/jobs" 
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentJobs />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/student/jobs/:id" 
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <JobDetails />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/student/applications" 
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentApplications />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/student/resume" 
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <Resume />
            </ProtectedRoute>
          } 
        />

        {/* Recruiter Routes */}
        <Route 
          path="/recruiter/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['recruiter']}>
              <RecruiterDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/recruiter/profile" 
          element={
            <ProtectedRoute allowedRoles={['recruiter']}>
              <RecruiterProfile />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/recruiter/post-job" 
          element={
            <ProtectedRoute allowedRoles={['recruiter']}>
              <PostJob />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/recruiter/jobs" 
          element={
            <ProtectedRoute allowedRoles={['recruiter']}>
              <MyJobs />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/recruiter/jobs/:id/applications" 
          element={
            <ProtectedRoute allowedRoles={['recruiter']}>
              <JobApplications />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/recruiter/applications/:id" 
          element={
            <ProtectedRoute allowedRoles={['recruiter']}>
              <ApplicationDetail />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/analytics" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Analytics />
            </ProtectedRoute>
          } 
        />

        {/* Admin Routes */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/users" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Users />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/jobs" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Jobs />
            </ProtectedRoute>
          } 
        />

        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
  
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;