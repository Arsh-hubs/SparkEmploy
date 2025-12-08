import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { jobsAPI, applicationsAPI } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Button from '../../components/ui/Button';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [applicationError, setApplicationError] = useState('');
  const [coverLetter, setCoverLetter] = useState('');

  useEffect(() => {
    fetchJobDetails();
    checkApplicationStatus();
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      const response = await jobsAPI.getJob(id);
      setJob(response.data.job);
    } catch (error) {
      console.error('Error fetching job details:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkApplicationStatus = async () => {
    // In a real app, you'd check if the student has already applied
    // For now, we'll simulate this check
    setHasApplied(false);
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/student-login');
      return;
    }

    setApplying(true);
    setApplicationError('');

    try {
      await applicationsAPI.applyForJob({
        jobId: id,
        coverLetter: coverLetter || `I am interested in the ${job.title} position at ${job.recruiter.companyName}. I believe my skills and experience make me a strong candidate for this role.`
      });
      
      setHasApplied(true);
      navigate('/student/applications');
    } catch (error) {
      console.error('Error applying for job:', error);
      if (error.response?.status === 400) {
        setApplicationError('You have already applied for this job.');
        setHasApplied(true);
      } else {
        setApplicationError(error.response?.data?.message || 'Failed to apply for job. Please try again.');
      }
    } finally {
      setApplying(false);
    }
  };

  const getDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Job Not Found</h2>
          <p className="text-gray-600 mb-4">The job you're looking for doesn't exist or has been removed.</p>
          <Link to="/student/jobs" className="text-blue-600 hover:text-blue-800">
            Browse All Jobs
          </Link>
        </div>
      </div>
    );
  }

  const daysRemaining = getDaysRemaining(job.applicationDeadline);
  const isExpired = daysRemaining < 0;
  const isEligible = user?.cgpa >= job.minCGPA && 
                    user?.department === job.department && 
                    user?.graduationYear === job.graduationYear;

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
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <Link 
                    to="/student/jobs" 
                    className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
                  >
                    ← Back to Jobs
                  </Link>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">{job.title}</h1>
                  <p className="text-xl text-gray-600 mb-4">{job.recruiter?.companyName}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <span className="mr-2">📍</span>
                      {job.location}
                    </div>
                    <div className="flex items-center">
                      <span className="mr-2">💰</span>
                      ${job.salary?.min?.toLocaleString()} - ${job.salary?.max?.toLocaleString()}
                    </div>
                    <div className="flex items-center">
                      <span className="mr-2">⏰</span>
                      {job.jobType}
                    </div>
                    <div className="flex items-center">
                      <span className="mr-2">🎓</span>
                      {job.department}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  {isExpired ? (
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                      Expired
                    </span>
                  ) : (
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      {daysRemaining} days left to apply
                    </span>
                  )}
                </div>
              </div>

              {/* Eligibility Check */}
              {user && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-800 mb-2">Eligibility Check</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <span className={`w-4 h-4 rounded-full mr-2 ${
                        user.cgpa >= job.minCGPA ? 'bg-green-500' : 'bg-red-500'
                      }`}></span>
                      CGPA: {user.cgpa} / {job.minCGPA} required
                    </div>
                    <div className="flex items-center">
                      <span className={`w-4 h-4 rounded-full mr-2 ${
                        user.department === job.department || job.department === 'Any' ? 'bg-green-500' : 'bg-red-500'
                      }`}></span>
                      Department: {user.department} {job.department !== 'Any' && `(${job.department} required)`}
                    </div>
                    <div className="flex items-center">
                      <span className={`w-4 h-4 rounded-full mr-2 ${
                        user.graduationYear === job.graduationYear ? 'bg-green-500' : 'bg-red-500'
                      }`}></span>
                      Graduation Year: {user.graduationYear} ({job.graduationYear} required)
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Job Details */}
              <div className="lg:col-span-2 space-y-6">
                {/* Job Description */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">Job Description</h2>
                  <div className="prose max-w-none">
                    <p className="text-gray-700 whitespace-pre-wrap">{job.description}</p>
                  </div>
                </div>

                {/* Requirements */}
                {job.requirements && job.requirements.length > 0 && (
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">Requirements</h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      {job.requirements.map((requirement, index) => (
                        <li key={index}>{requirement}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Skills Required */}
                {job.skillsRequired && job.skillsRequired.length > 0 && (
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">Skills Required</h2>
                    <div className="flex flex-wrap gap-2">
                      {job.skillsRequired.map((skill, index) => (
                        <span 
                          key={index}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar - Application & Company Info */}
              <div className="space-y-6">
                {/* Application Box */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Apply for this Job</h3>
                  
                  {!user ? (
                    <div className="text-center">
                      <p className="text-gray-600 mb-4">Please login to apply for this job</p>
                      <Link
                        to="/student-login"
                        className="bg-blue-600 text-white w-full py-2 rounded-lg hover:bg-blue-700 transition duration-200 block"
                      >
                        Login to Apply
                      </Link>
                    </div>
                  ) : hasApplied ? (
                    <div className="text-center">
                      <div className="text-green-600 mb-2">✅ Already Applied</div>
                      <p className="text-gray-600 text-sm mb-4">
                        You have already submitted your application for this position.
                      </p>
                      <Link
                        to="/student/applications"
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        View Your Applications
                      </Link>
                    </div>
                  ) : isExpired ? (
                    <div className="text-center">
                      <div className="text-red-600 mb-2">⏰ Application Closed</div>
                      <p className="text-gray-600 text-sm">
                        The application deadline for this job has passed.
                      </p>
                    </div>
                  ) : !isEligible ? (
                    <div className="text-center">
                      <div className="text-yellow-600 mb-2">⚠️ Not Eligible</div>
                      <p className="text-gray-600 text-sm">
                        You don't meet the eligibility criteria for this job.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Cover Letter (Optional)
                        </label>
                        <textarea
                          rows="4"
                          value={coverLetter}
                          onChange={(e) => setCoverLetter(e.target.value)}
                          placeholder="Why are you interested in this position? What makes you a good fit?"
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      
                      {applicationError && (
                        <div className="bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded text-sm">
                          {applicationError}
                        </div>
                      )}

                      <Button
                        onClick={handleApply}
                        loading={applying}
                        className="w-full"
                      >
                        Submit Application
                      </Button>
                    </div>
                  )}
                </div>

                {/* Company Information */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">About the Company</h3>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-800">{job.recruiter?.companyName}</h4>
                      {job.recruiter?.industry && (
                        <p className="text-gray-600 text-sm">{job.recruiter.industry}</p>
                      )}
                    </div>
                    
                    {job.recruiter?.description && (
                      <p className="text-gray-700 text-sm line-clamp-4">
                        {job.recruiter.description}
                      </p>
                    )}

                    <div className="space-y-2 text-sm text-gray-600">
                      {job.recruiter?.website && (
                        <div className="flex items-center">
                          <span className="mr-2">🌐</span>
                          <a 
                            href={job.recruiter.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800"
                          >
                            Company Website
                          </a>
                        </div>
                      )}
                      {job.recruiter?.companySize && (
                        <div className="flex items-center">
                          <span className="mr-2">👥</span>
                          {job.recruiter.companySize} employees
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Job Summary */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Job Summary</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Job Type:</span>
                      <span className="text-gray-800">{job.jobType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Department:</span>
                      <span className="text-gray-800">{job.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="text-gray-800">{job.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Salary:</span>
                      <span className="text-gray-800">
                        ${job.salary?.min?.toLocaleString()} - ${job.salary?.max?.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Min CGPA:</span>
                      <span className="text-gray-800">{job.minCGPA}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Graduation Year:</span>
                      <span className="text-gray-800">{job.graduationYear}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Application Deadline:</span>
                      <span className="text-gray-800">
                        {new Date(job.applicationDeadline).toLocaleDateString()}
                      </span>
                    </div>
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

export default JobDetails;