import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { recruiterAPI, jobsAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    applicationsByStatus: {
      applied: 0,
      shortlisted: 0,
      interview: 0,
      rejected: 0,
      selected: 0
    }
  });
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsResponse, jobsResponse] = await Promise.all([
        recruiterAPI.getStats(),
        recruiterAPI.getJobs()
      ]);

      setStats(statsResponse.data.stats);
      setRecentJobs(jobsResponse.data.jobs.slice(0, 5)); // Show only 5 recent jobs
    } catch (error) {
      console.error('Error fetching recruiter dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-green-800">SparkEmploy</h2>
            <p className="text-sm text-gray-600">Recruiter Portal</p>
          </div>
          <nav className="mt-6">
            {[
              { name: 'Dashboard', path: '/recruiter/dashboard', icon: '📊' },
              { name: 'Company Profile', path: '/recruiter/profile', icon: '🏢' },
              { name: 'Post New Job', path: '/recruiter/post-job', icon: '➕' },
              { name: 'My Job Postings', path: '/recruiter/jobs', icon: '💼' },
              { name: 'Applications', path: '/recruiter/applications', icon: '📝' },
              { name: 'Analytics', path: '/recruiter/analytics', icon: '📈' },
            ].map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="flex items-center px-6 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition duration-200"
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Welcome Section */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              Welcome, {user?.contactPerson}!
            </h1>
            <p className="text-gray-600 mt-2">
              {user?.companyName} - Recruiter Dashboard
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <span className="text-2xl">💼</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Jobs</p>
                  <p className="text-2xl font-bold text-gray-800">{stats.totalJobs}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg">
                  <span className="text-2xl">✅</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Active Jobs</p>
                  <p className="text-2xl font-bold text-gray-800">{stats.activeJobs}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <span className="text-2xl">📝</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Applications</p>
                  <p className="text-2xl font-bold text-gray-800">{stats.totalApplications}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <span className="text-2xl">👥</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Shortlisted</p>
                  <p className="text-2xl font-bold text-gray-800">{stats.applicationsByStatus.shortlisted}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Application Status Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Application Status</h3>
              <div className="space-y-3">
                {Object.entries(stats.applicationsByStatus).map(([status, count]) => (
                  <div key={status} className="flex justify-between items-center">
                    <span className="capitalize text-gray-600">{status}</span>
                    <span className="font-semibold">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link 
                  to="/recruiter/post-job" 
                  className="block p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-200 text-center"
                >
                  ➕ Post New Job
                </Link>
                <Link 
                  to="/recruiter/jobs" 
                  className="block p-3 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition duration-200 text-center"
                >
                  💼 Manage Jobs
                </Link>
                <Link 
                  to="/recruiter/profile" 
                  className="block p-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200 text-center"
                >
                  🏢 Update Profile
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Job Postings */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Recent Job Postings</h2>
              <Link 
                to="/recruiter/jobs" 
                className="text-green-600 hover:text-green-800 font-medium"
              >
                View All Jobs
              </Link>
            </div>
            
            {recentJobs.length > 0 ? (
              <div className="space-y-4">
                {recentJobs.map((job) => (
                  <div key={job._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg text-gray-800">{job.title}</h3>
                            <p className="text-gray-600">{job.department} • {job.location}</p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            job.isActive && new Date(job.applicationDeadline) > new Date() 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {job.isActive && new Date(job.applicationDeadline) > new Date() ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                        <div className="flex items-center mt-2 space-x-4 text-sm text-gray-500">
                          <span>💰 ${job.salary?.min?.toLocaleString()} - ${job.salary?.max?.toLocaleString()}</span>
                          <span>⏰ {job.jobType}</span>
                          <span>📅 {new Date(job.applicationDeadline).toLocaleDateString()}</span>
                          <span>👥 {job.applicationsReceived || 0} applications</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <div className="flex space-x-2">
                        <Link
                          to={`/recruiter/jobs/${job._id}/applications`}
                          className="text-green-600 hover:text-green-800 text-sm font-medium"
                        >
                          View Applications ({job.applicationsReceived || 0})
                        </Link>
                      </div>
                      <div className="flex space-x-2">
                        <Link
                          to={`/recruiter/jobs/${job._id}/edit`}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          Edit
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No job postings yet.</p>
                <p className="text-gray-400 text-sm mt-2">
                  Start by posting your first job to attract talented students.
                </p>
                <Link 
                  to="/recruiter/post-job" 
                  className="inline-block mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-200"
                >
                  Post Your First Job
                </Link>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default RecruiterDashboard;