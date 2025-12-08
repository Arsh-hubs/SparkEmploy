import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const StudentDashboard = () => {
  const [student, setStudent] = useState(null);
  const [stats, setStats] = useState({
    applications: 0,
    shortlisted: 0,
    interviews: 0
  });
  const [recommendedJobs, setRecommendedJobs] = useState([]);

  useEffect(() => {
    fetchStudentData();
    fetchRecommendedJobs();
  }, []);

  const fetchStudentData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/students/profile', {
        headers: { Authorization: `Bearer ${token}` } // ✅ Fixed
      });
      setStudent(response.data);

      // Fetch application stats
      const statsResponse = await axios.get('/api/applications/stats', {
        headers: { Authorization: `Bearer ${token}` } // ✅ Fixed
      });
      setStats(statsResponse.data);
    } catch (error) {
      console.error('Error fetching student data:', error);
    }
  };

  const fetchRecommendedJobs = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/jobs/recommended', {
        headers: { Authorization: `Bearer ${token}` } // ✅ Fixed
      });
      setRecommendedJobs(response.data);
    } catch (error) {
      console.error('Error fetching recommended jobs:', error);
    }
  };

  if (!student) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <div className="flex">
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <div className="p-6">
            <h2 className="text-xl font-bold text-blue-800">SparkEmploy</h2>
          </div>
          <nav className="mt-6">
            {[
              { name: 'Dashboard', path: '/student/dashboard', icon: '📊' },
              { name: 'Profile', path: '/student/profile', icon: '👤' },
              { name: 'Job Search', path: '/student/jobs', icon: '🔍' },
              { name: 'Applications', path: '/student/applications', icon: '📝' },
              { name: 'Interviews', path: '/student/interviews', icon: '🎯' },
              { name: 'Messages', path: '/student/messages', icon: '💬' },
              { name: 'Notifications', path: '/student/notifications', icon: '🔔' }
            ].map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700"
              >
                <span className="mr-3">{item.icon}</span>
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
              Welcome back, {student.firstName}!
            </h1>
            <p className="text-gray-600">
              Here's your recruitment dashboard overview
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <span className="text-2xl">📝</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Applications</p>
                  <p className="text-2xl font-bold text-gray-800">{stats.applications}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg">
                  <span className="text-2xl">✅</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Shortlisted</p>
                  <p className="text-2xl font-bold text-gray-800">{stats.shortlisted}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <span className="text-2xl">🎯</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Interviews</p>
                  <p className="text-2xl font-bold text-gray-800">{stats.interviews}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Jobs */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Recommended Jobs</h2>
              <Link
                to="/student/jobs"
                className="text-blue-600 hover:text-blue-800"
              >
                View All
              </Link>
            </div>

            <div className="space-y-4">
              {recommendedJobs.map((job) => (
                <div key={job._id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800">{job.title}</h3>
                      <p className="text-gray-600">{job.recruiter?.companyName}</p>
                      <div className="flex items-center mt-2 space-x-4 text-sm text-gray-500">
                        <span>📍 {job.location}</span>
                        <span>💰 ${job.salary?.min} - ${job.salary?.max}</span>
                        <span>⏰ {job.jobType}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">
                        Deadline: {new Date(job.applicationDeadline).toLocaleDateString()}
                      </p>
                      <Link
                        to={`/student/jobs/${job._id}`}  // ✅ Fixed
                        className="inline-block mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                      >
                        Apply Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;
