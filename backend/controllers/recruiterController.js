import Recruiter from '../models/Recruiter.js';
import Job from '../models/Job.js';
import Application from '../models/Application.js';

// Get recruiter profile
export const getRecruiterProfile = async (req, res) => {
  try {
    const recruiter = await Recruiter.findById(req.user.userId);
    
    if (!recruiter) {
      return res.status(404).json({
        success: false,
        message: 'Recruiter not found'
      });
    }

    res.json({
      success: true,
      recruiter
    });
  } catch (error) {
    console.error('Get recruiter profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Update recruiter profile
export const updateRecruiterProfile = async (req, res) => {
  try {
    const {
      companyName,
      contactPerson,
      phone,
      companySize,
      industry,
      website,
      description
    } = req.body;

    const recruiter = await Recruiter.findByIdAndUpdate(
      req.user.userId,
      {
        companyName,
        contactPerson,
        phone,
        companySize,
        industry,
        website,
        description
      },
      { new: true, runValidators: true }
    );

    if (!recruiter) {
      return res.status(404).json({
        success: false,
        message: 'Recruiter not found'
      });
    }

    res.json({
      success: true,
      message: 'Profile updated successfully',
      recruiter
    });
  } catch (error) {
    console.error('Update recruiter profile error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Get recruiter stats
export const getRecruiterStats = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiter: req.user.userId });
    const applications = await Application.find({ 
      job: { $in: jobs.map(job => job._id) } 
    });

    const stats = {
      totalJobs: jobs.length,
      activeJobs: jobs.filter(job => job.isActive && new Date() < job.applicationDeadline).length,
      totalApplications: applications.length,
      applicationsByStatus: {
        applied: applications.filter(app => app.status === 'Applied').length,
        shortlisted: applications.filter(app => app.status === 'Shortlisted').length,
        interview: applications.filter(app => app.status === 'Interview').length,
        rejected: applications.filter(app => app.status === 'Rejected').length,
        selected: applications.filter(app => app.status === 'Selected').length
      }
    };

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Get recruiter stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Get recruiter's jobs
export const getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiter: req.user.userId })
      .populate('recruiter', 'companyName')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      jobs,
      count: jobs.length
    });
  } catch (error) {
    console.error('Get recruiter jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};