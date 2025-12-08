import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { studentAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Button from '../../components/ui/Button';

const Resume = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resumeFile, setResumeFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await studentAPI.getProfile();
      setProfile(response.data.student);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (file.type !== 'application/pdf') {
        setUploadError('Please upload a PDF file');
        return;
      }
      
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setUploadError('File size must be less than 5MB');
        return;
      }

      setResumeFile(file);
      setUploadError('');
      setUploadMessage('');
    }
  };

  const handleUpload = async () => {
    if (!resumeFile) {
      setUploadError('Please select a file to upload');
      return;
    }

    setUploading(true);
    setUploadError('');
    setUploadMessage('');

    try {
      // In a real application, you would upload the file to your server
      // For now, we'll simulate a successful upload
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setUploadMessage('Resume uploaded successfully!');
      setResumeFile(null);
      
      // Refresh profile to show the new resume
      fetchProfile();
    } catch (error) {
      setUploadError('Failed to upload resume. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = () => {
    if (profile?.resume) {
      // In a real application, this would download the actual file
      alert('Downloading resume...');
    } else {
      setUploadError('No resume found to download');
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
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">My Resume</h1>
              <p className="text-gray-600">Upload and manage your resume for job applications</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Resume Upload */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Upload Resume</h2>
                
                {uploadMessage && (
                  <div className="mb-4 bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded">
                    {uploadMessage}
                  </div>
                )}

                {uploadError && (
                  <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
                    {uploadError}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select PDF File
                    </label>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Maximum file size: 5MB. Only PDF files are accepted.
                    </p>
                  </div>

                  {resumeFile && (
                    <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                      <p className="text-sm text-blue-800">
                        Selected file: <strong>{resumeFile.name}</strong>
                      </p>
                      <p className="text-xs text-blue-600 mt-1">
                        Size: {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  )}

                  <Button
                    onClick={handleUpload}
                    loading={uploading}
                    disabled={!resumeFile || uploading}
                    className="w-full"
                  >
                    {uploading ? 'Uploading...' : 'Upload Resume'}
                  </Button>
                </div>
              </div>

              {/* Current Resume */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Current Resume</h2>
                
                {profile?.resume ? (
                  <div className="space-y-4">
                    <div className="bg-green-50 border border-green-200 rounded-md p-4">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">📄</span>
                        <div>
                          <p className="text-green-800 font-medium">Resume uploaded</p>
                          <p className="text-green-600 text-sm">Your resume is ready for job applications</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button
                        onClick={handleDownload}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                      >
                        Download Resume
                      </button>
                      <button className="w-full border border-red-600 text-red-600 py-2 rounded-lg hover:bg-red-50 transition duration-200">
                        Delete Resume
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-6xl mb-4">📝</div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">No Resume Uploaded</h3>
                    <p className="text-gray-600 text-sm">
                      Upload your resume to apply for jobs and increase your chances of getting hired.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Resume Preview */}
            <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Resume Preview</h2>
              
              {profile ? (
                <div className="border border-gray-200 rounded-lg p-6">
                  {/* Header */}
                  <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 mb-1">
                      {profile.firstName} {profile.lastName}
                    </h1>
                    {profile.resumeHeadline && (
                      <p className="text-gray-600 text-lg mb-2">{profile.resumeHeadline}</p>
                    )}
                    <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                      <div>{profile.email}</div>
                      {profile.phone && <div>{profile.phone}</div>}
                      {profile.address && <div>{profile.address}</div>}
                    </div>
                  </div>

                  {/* Education */}
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold border-b border-gray-200 pb-2 mb-3">Education</h2>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-medium">{profile.department}</h3>
                          <p className="text-gray-600 text-sm">Student ID: {profile.studentId}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">Graduation: {profile.graduationYear}</p>
                          <p className="text-gray-600 text-sm">CGPA: {profile.cgpa}/4.0</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  {profile.skills && profile.skills.length > 0 && (
                    <div className="mb-6">
                      <h2 className="text-lg font-semibold border-b border-gray-200 pb-2 mb-3">Skills</h2>
                      <div className="flex flex-wrap gap-2">
                        {profile.skills.map((skill, index) => (
                          <span 
                            key={index}
                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bio */}
                  {profile.bio && (
                    <div>
                      <h2 className="text-lg font-semibold border-b border-gray-200 pb-2 mb-3">About Me</h2>
                      <p className="text-gray-700 whitespace-pre-wrap">{profile.bio}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  Complete your profile to see a resume preview
                </div>
              )}
            </div>

            {/* Tips */}
            <div className="bg-blue-50 rounded-lg p-6 mt-6">
              <h3 className="text-lg font-semibold mb-3 text-blue-800">Resume Tips</h3>
              <ul className="space-y-2 text-sm text-blue-700">
                <li>• Keep your resume to 1-2 pages maximum</li>
                <li>• Use clear, professional formatting</li>
                <li>• Highlight relevant skills and projects</li>
                <li>• Include your CGPA if it's 3.0 or above</li>
                <li>• Tailor your resume for each job application</li>
                <li>• Proofread for spelling and grammar errors</li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Resume;