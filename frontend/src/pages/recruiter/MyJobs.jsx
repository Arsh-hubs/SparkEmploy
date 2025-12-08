import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { recruiterAPI, jobsAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Button from '../../components/ui/Button';

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await recruiterAPI.getJobs();
      setJobs(response.data.jobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job? This action cannot be undone.')) {
      return;
    }

    try {
      setDeletingId(jobId);
      await jobsAPI.deleteJob(jobId);
      setJobs(jobs.filter(job => job._id !== jobId));
    } catch (error) {
      console.error('Error deleting job:', error);
      alert('Failed to delete job');
    } finally {
      setDeletingId(null);
    }
  };

  const toggleJobStatus = async (jobId, currentStatus) => {
    try {
      await jobsAPI.updateJob(jobId, { isActive: !currentStatus });
      setJobs(jobs.map(job => 
        job._id === jobId ? { ...job, isActive: !currentStatus } : job
      ));
    } catch (error) {
      console.error('Error updating job status:', error);
      alert('Failed to update job status');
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
            ].map((item) => (
              <a
                key={item.name}
                href={item.path}
                className="flex items-center px-6 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition duration-200"
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">My Job Postings</h1>
              <p className="text-gray-600">Manage your job listings and view applications</p>
            </div>
            <Link
              to="/recruiter/post-job"
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-200"
            >
              ➕ Post New Job
            </Link>
          </div>

          {jobs.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="text-6xl mb-4">💼</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No Jobs Posted Yet</h3>
              <p className="text-gray-600 mb-6">Start by posting your first job to attract talented students.</p>
              <Link
                to="/recruiter/post-job"
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition duration-200"
              >
                Post Your First Job
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {jobs.map((job) => (
                <div key={job._id} className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-800">{job.title}</h3>
                          <p className="text-gray-600 mt-1">
                            {job.department} • {job.location} • {job.jobType}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            job.isActive && new Date(job.applicationDeadline) > new Date() 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {job.isActive && new Date(job.applicationDeadline) > new Date() ? 'Active' : 'Inactive'}
                          </span>
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                            {job.applicationsReceived || 0} Applications
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Salary:</span> ${job.salary?.min?.toLocaleString()} - ${job.salary?.max?.toLocaleString()}
                    </div>
                    <div>
                      <span className="font-medium">Min CGPA:</span> {job.minCGPA}
                    </div>
                    <div>
                      <span className="font-medium">Deadline:</span> {new Date(job.applicationDeadline).toLocaleDateString()}
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 line-clamp-2">
                    {job.description}
                  </p>

                  <div className="flex justify-between items-center">
                    <div className="flex space-x-3">
                      <Link
                        to={`/recruiter/jobs/${job._id}/applications`}
                        className="text-green-600 hover:text-green-800 font-medium"
                      >
                        View Applications ({job.applicationsReceived || 0})
                      </Link>
                      <Link
                        to={`/recruiter/jobs/${job._id}/edit`}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Edit
                      </Link>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => toggleJobStatus(job._id, job.isActive)}
                        className={`px-3 py-1 rounded text-sm ${
                          job.isActive 
                            ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' 
                            : 'bg-green-100 text-green-800 hover:bg-green-200'
                        }`}
                      >
                        {job.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleDeleteJob(job._id)}
                        disabled={deletingId === job._id}
                        className="bg-red-100 text-red-800 px-3 py-1 rounded text-sm hover:bg-red-200 disabled:opacity-50"
                      >
                        {deletingId === job._id ? 'Deleting...' : 'Delete'}
                      </button>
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

export default MyJobs;