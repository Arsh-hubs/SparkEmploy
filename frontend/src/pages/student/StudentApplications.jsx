import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const StudentApplications = () => {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchApplications();
  }, [statusFilter]);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const [applicationsResponse, statsResponse] = await Promise.all([
        studentAPI.getApplications(),
        studentAPI.getApplicationStats()
      ]);

      setApplications(applicationsResponse.data.applications);
      setStats(statsResponse.data.stats);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      Applied: 'bg-blue-100 text-blue-800',
      Shortlisted: 'bg-green-100 text-green-800',
      Interview: 'bg-purple-100 text-purple-800',
      Rejected: 'bg-red-100 text-red-800',
      Selected: 'bg-green-100 text-green-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      Applied: '📝',
      Shortlisted: '✅',
      Interview: '🎯',
      Rejected: '❌',
      Selected: '🏆'
    };
    return icons[status] || '📄';
  };

  const filteredApplications = statusFilter
    ? applications.filter(app => app.status === statusFilter)
    : applications;

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-blue-800">SparkEmploy</h2>
            <p className="text-sm text-gray-600">Student Portal</p>
          </div>
          <nav className="mt-6">
            {[
              { name: 'Dashboard', path: '/student/dashboard', icon: '📊' },
              { name: 'My Profile', path: '/student/profile', icon: '👤' },
              { name: 'Browse Jobs', path: '/student/jobs', icon: '🔍' },
              { name: 'My Applications', path: '/student/applications', icon: '📝' },
              { name: 'Resume', path: '/student/resume', icon: '📄' },
            ].map((item) => (
              <a
                key={item.name}
                href={item.path}
                className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition duration-200"
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">My Applications</h1>
            <p className="text-gray-600">Track your job applications and their status</p>
          </div>

          {/* Application Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            {[
              { status: 'Total', count: stats.total || 0, color: 'bg-gray-100 text-gray-800', icon: '📊' },
              { status: 'Applied', count: stats.applied || 0, color: 'bg-blue-100 text-blue-800', icon: '📝' },
              { status: 'Shortlisted', count: stats.shortlisted || 0, color: 'bg-green-100 text-green-800', icon: '✅' },
              { status: 'Interview', count: stats.interview || 0, color: 'bg-purple-100 text-purple-800', icon: '🎯' },
              { status: 'Selected', count: stats.selected || 0, color: 'bg-green-100 text-green-800', icon: '🏆' },
            ].map((stat) => (
              <div key={stat.status} className="bg-white rounded-lg shadow-sm p-4 text-center">
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-gray-800">{stat.count}</div>
                <div className="text-sm text-gray-600">{stat.status}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
            <div className="flex flex-wrap gap-4 items-center">
              <span className="text-sm font-medium text-gray-700">Filter by Status:</span>
              <button
                onClick={() => setStatusFilter('')}
                className={`px-3 py-1 rounded-full text-sm ${
                  !statusFilter ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {['Applied', 'Shortlisted', 'Interview', 'Rejected', 'Selected'].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1 rounded-full text-sm ${
                    statusFilter === status 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Applications List */}
          {filteredApplications.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {statusFilter ? `No ${statusFilter} Applications` : 'No Applications Yet'}
              </h3>
              <p className="text-gray-600 mb-6">
                {statusFilter 
                  ? `You don't have any applications with status "${statusFilter}".`
                  : 'Start applying to jobs to see your applications here.'
                }
              </p>
              {!statusFilter && (
                <Link
                  to="/student/jobs"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Browse Jobs
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredApplications.map((application) => (
                <div key={application._id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-1">
                              <Link 
                                to={`/student/jobs/${application.job._id}`}
                                className="hover:text-blue-600 transition-colors"
                              >
                                {application.job.title}
                              </Link>
                            </h3>
                            <p className="text-gray-600">{application.job.recruiter?.companyName}</p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                              {getStatusIcon(application.status)} {application.status}
                            </span>
                            <span className="text-sm text-gray-500">
                              Applied: {new Date(application.appliedAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Location:</span> {application.job.location}
                      </div>
                      <div>
                        <span className="font-medium">Job Type:</span> {application.job.jobType}
                      </div>
                      <div>
                        <span className="font-medium">Salary:</span> ${application.job.salary?.min?.toLocaleString()} - ${application.job.salary?.max?.toLocaleString()}
                      </div>
                    </div>

                    {application.coverLetter && (
                      <div className="mb-4">
                        <p className="text-gray-700 text-sm line-clamp-2">
                          <span className="font-medium">Cover Letter:</span> {application.coverLetter}
                        </p>
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <div className="flex space-x-4">
                        <Link
                          to={`/student/jobs/${application.job._id}`}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          View Job Details
                        </Link>
                        {application.interviewDate && (
                          <span className="text-purple-600 text-sm font-medium">
                            Interview: {new Date(application.interviewDate).toLocaleDateString()}
                          </span>
                        )}
                        {application.interviewLink && (
                          <a 
                            href={application.interviewLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-green-600 hover:text-green-800 text-sm font-medium"
                          >
                            Join Interview
                          </a>
                        )}
                      </div>
                      
                      {application.status === 'Shortlisted' && (
                        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                          Under Review
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default StudentApplications;