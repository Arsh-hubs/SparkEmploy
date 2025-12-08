import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { applicationsAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Button from '../../components/ui/Button';

const ApplicationDetail = () => {
  const { id } = useParams();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchApplication();
  }, [id]);

  const fetchApplication = async () => {
    try {
      setLoading(true);
      const response = await applicationsAPI.getApplication(id);
      setApplication(response.data.application);
    } catch (error) {
      console.error('Error fetching application:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    try {
      setUpdating(true);
      await applicationsAPI.updateApplicationStatus(id, { status: newStatus });
      setApplication(prev => ({ ...prev, status: newStatus }));
    } catch (error) {
      console.error('Error updating application status:', error);
      alert('Failed to update application status');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!application) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Application Not Found</h2>
          <p className="text-gray-600 mb-4">The application you're looking for doesn't exist.</p>
          <Link to="/recruiter/jobs" className="text-green-600 hover:text-green-800">
            Back to Applications
          </Link>
        </div>
      </div>
    );
  }

  const student = application.student;
  const job = application.job;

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
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">Application Details</h1>
                  <p className="text-gray-600 mt-1">
                    Reviewing application for {job.title} at {job.companyName}
                  </p>
                </div>
                <Link
                  to={`/recruiter/jobs/${job._id}/applications`}
                  className="text-green-600 hover:text-green-800 font-medium"
                >
                  ← Back to Applications
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Student Information */}
              <div className="lg:col-span-2 space-y-6">
                {/* Student Profile */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">Student Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Full Name</label>
                      <p className="text-gray-800">{student.firstName} {student.lastName}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Student ID</label>
                      <p className="text-gray-800">{student.studentId}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Email</label>
                      <p className="text-gray-800">{student.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Phone</label>
                      <p className="text-gray-800">{student.phone || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Department</label>
                      <p className="text-gray-800">{student.department}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Graduation Year</label>
                      <p className="text-gray-800">{student.graduationYear}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">CGPA</label>
                      <p className="text-gray-800">{student.cgpa}</p>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {student.skills?.map((skill, index) => (
                      <span 
                        key={index}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Cover Letter */}
                {application.coverLetter && (
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">Cover Letter</h2>
                    <div className="prose max-w-none">
                      <p className="text-gray-700 whitespace-pre-wrap">{application.coverLetter}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions & Status */}
              <div className="space-y-6">
                {/* Application Status */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">Application Status</h2>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Current Status</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        application.status === 'Applied' ? 'bg-blue-100 text-blue-800' :
                        application.status === 'Shortlisted' ? 'bg-green-100 text-green-800' :
                        application.status === 'Interview' ? 'bg-purple-100 text-purple-800' :
                        application.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {application.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Applied On</span>
                      <span className="text-gray-800">{new Date(application.appliedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">Quick Actions</h2>
                  <div className="space-y-3">
                    <Button
                      variant="success"
                      className="w-full"
                      onClick={() => handleStatusUpdate('Shortlisted')}
                      loading={updating}
                      disabled={application.status === 'Shortlisted'}
                    >
                      Shortlist Candidate
                    </Button>
                    <Button
                      variant="primary"
                      className="w-full"
                      onClick={() => handleStatusUpdate('Interview')}
                      loading={updating}
                      disabled={application.status === 'Interview'}
                    >
                      Schedule Interview
                    </Button>
                    <Button
                      variant="danger"
                      className="w-full"
                      onClick={() => handleStatusUpdate('Rejected')}
                      loading={updating}
                      disabled={application.status === 'Rejected'}
                    >
                      Reject Application
                    </Button>
                    <Button
                      variant="success"
                      className="w-full"
                      onClick={() => handleStatusUpdate('Selected')}
                      loading={updating}
                      disabled={application.status === 'Selected'}
                    >
                      Select Candidate
                    </Button>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">Contact Student</h2>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Email</label>
                      <p className="text-gray-800">{student.email}</p>
                    </div>
                    {student.phone && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Phone</label>
                        <p className="text-gray-800">{student.phone}</p>
                      </div>
                    )}
                    <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition duration-200">
                      Send Message
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ApplicationDetail;