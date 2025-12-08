import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { applicationsAPI, jobsAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Button from '../../components/ui/Button';

const JobApplications = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(null);

  useEffect(() => {
    fetchJobAndApplications();
  }, [id]);

  const fetchJobAndApplications = async () => {
    try {
      setLoading(true);
      const [jobResponse, applicationsResponse] = await Promise.all([
        jobsAPI.getJob(id),
        applicationsAPI.getJobApplications(id)
      ]);

      setJob(jobResponse.data.job);
      setApplications(applicationsResponse.data.applications);
    } catch (error) {
      console.error('Error fetching job and applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (applicationId, newStatus) => {
    try {
      setUpdatingStatus(applicationId);
      await applicationsAPI.updateApplicationStatus(applicationId, { status: newStatus });
      
      // Update local state
      setApplications(applications.map(app => 
        app._id === applicationId ? { ...app, status: newStatus } : app
      ));
    } catch (error) {
      console.error('Error updating application status:', error);
      alert('Failed to update application status');
    } finally {
      setUpdatingStatus(null);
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

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Job Not Found</h2>
          <p className="text-gray-600 mb-4">The job you're looking for doesn't exist.</p>
          <Link to="/recruiter/jobs" className="text-green-600 hover:text-green-800">
            Back to My Jobs
          </Link>
        </div>
      </div>
    );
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
          {/* Job Header */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{job.title}</h1>
                <p className="text-gray-600 mt-1">
                  {job.department} • {job.location} • {job.jobType}
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  Posted on {new Date(job.createdAt).toLocaleDateString()} • 
                  Deadline: {new Date(job.applicationDeadline).toLocaleDateString()} • 
                  {job.applicationsReceived || 0} Applications
                </p>
              </div>
              <Link
                to="/recruiter/jobs"
                className="text-green-600 hover:text-green-800 font-medium"
              >
                ← Back to Jobs
              </Link>
            </div>
          </div>

          {/* Applications */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                Applications ({applications.length})
              </h2>
              <div className="flex space-x-2">
                <select className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-green-500 focus:border-green-500">
                  <option value="">All Status</option>
                  <option value="Applied">Applied</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Interview">Interview</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Selected">Selected</option>
                </select>
              </div>
            </div>

            {applications.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Applications Yet</h3>
                <p className="text-gray-600">Applications will appear here as students apply to your job.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((application) => (
                  <div key={application._id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-800">
                          {application.student?.firstName} {application.student?.lastName}
                        </h3>
                        <p className="text-gray-600">
                          {application.student?.department} • CGPA: {application.student?.cgpa} • 
                          Graduation: {application.student?.graduationYear}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {application.student?.skills?.slice(0, 4).map((skill, index) => (
                            <span 
                              key={index}
                              className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm"
                            >
                              {skill}
                            </span>
                          ))}
                          {application.student?.skills?.length > 4 && (
                            <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                              +{application.student.skills.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                          {application.status}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(application.appliedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {application.coverLetter && (
                      <div className="mb-4">
                        <p className="text-gray-700 text-sm line-clamp-2">
                          {application.coverLetter}
                        </p>
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <div className="flex space-x-3">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          View Profile
                        </button>
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          Download Resume
                        </button>
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          Schedule Interview
                        </button>
                      </div>
                      <div className="flex space-x-2">
                        <select
                          value={application.status}
                          onChange={(e) => handleStatusUpdate(application._id, e.target.value)}
                          disabled={updatingStatus === application._id}
                          className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-green-500 focus:border-green-500 disabled:opacity-50"
                        >
                          <option value="Applied">Applied</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Interview">Interview</option>
                          <option value="Rejected">Rejected</option>
                          <option value="Selected">Selected</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default JobApplications;