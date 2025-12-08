import Application from '../models/Application.js';
import Job from '../models/Job.js';
import Student from '../models/Student.js';

// Apply for job
export const applyForJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    const studentId = req.user.userId;

    // Check if job exists and is active
    const job = await Job.findOne({ 
      _id: jobId, 
      isActive: true,
      applicationDeadline: { $gt: new Date() }
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found or application deadline has passed'
      });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      student: studentId
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job'
      });
    }

    // Check application limit
    if (job.applicationsReceived >= job.maxApplications) {
      return res.status(400).json({
        success: false,
        message: 'Application limit reached for this job'
      });
    }

    // Create application
    const application = new Application({
      job: jobId,
      student: studentId,
      coverLetter,
      resume: req.body.resume // This would be handled with file upload
    });

    await application.save();

    // Update applications count
    job.applicationsReceived += 1;
    await job.save();

    // Populate application details
    await application.populate('job', 'title companyName location');
    await application.populate('student', 'firstName lastName email department cgpa');

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      application
    });
  } catch (error) {
    console.error('Apply for job error:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Get applications for a job (recruiter)
export const getJobApplications = async (req, res) => {
  try {
    const { jobId } = req.params;
    
    // Verify job belongs to recruiter
    const job = await Job.findOne({ 
      _id: jobId, 
      recruiter: req.user.userId 
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found or access denied'
      });
    }

    const applications = await Application.find({ job: jobId })
      .populate('student', 'firstName lastName email department cgpa skills graduationYear')
      .sort({ appliedAt: -1 });

    res.json({
      success: true,
      applications,
      count: applications.length
    });
  } catch (error) {
    console.error('Get job applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Update application status
export const updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status, notes, interviewDate, interviewLink } = req.body;

    const application = await Application.findById(applicationId)
      .populate('job');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Verify recruiter owns the job
    const job = await Job.findOne({
      _id: application.job._id,
      recruiter: req.user.userId
    });

    if (!job) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    application.status = status;
    if (notes) application.notes = notes;
    if (interviewDate) application.interviewDate = interviewDate;
    if (interviewLink) application.interviewLink = interviewLink;

    await application.save();

    res.json({
      success: true,
      message: 'Application status updated successfully',
      application
    });
  } catch (error) {
    console.error('Update application status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Get application details
export const getApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('job', 'title companyName location jobType salary')
      .populate('student', 'firstName lastName email department cgpa skills phone resume');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Check if user has permission to view this application
    if (req.user.role === 'student' && application.student._id.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    if (req.user.role === 'recruiter') {
      const job = await Job.findOne({ 
        _id: application.job._id, 
        recruiter: req.user.userId 
      });
      
      if (!job) {
        return res.status(403).json({
          success: false,
          message: 'Access denied'
        });
      }
    }

    res.json({
      success: true,
      application
    });
  } catch (error) {
    console.error('Get application error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};