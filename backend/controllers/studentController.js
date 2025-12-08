import Student from '../models/Student.js';
import Application from '../models/Application.js';
import Job from '../models/Job.js';

// Get student profile
export const getStudentProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.userId);
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    res.json({
      success: true,
      student
    });
  } catch (error) {
    console.error('Get student profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Update student profile
export const updateStudentProfile = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      phone,
      address,
      bio,
      skills,
      resumeHeadline,
      cgpa,
      graduationYear
    } = req.body;

    const student = await Student.findByIdAndUpdate(
      req.user.userId,
      {
        firstName,
        lastName,
        phone,
        address,
        bio,
        skills: Array.isArray(skills) ? skills : skills.split(',').map(skill => skill.trim()).filter(skill => skill),
        resumeHeadline,
        cgpa,
        graduationYear
      },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    res.json({
      success: true,
      message: 'Profile updated successfully',
      student
    });
  } catch (error) {
    console.error('Update student profile error:', error);
    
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

// Get student applications
export const getStudentApplications = async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user.userId })
      .populate('job', 'title companyName location jobType salary applicationDeadline')
      .populate('job.recruiter', 'companyName')
      .sort({ appliedAt: -1 });

    res.json({
      success: true,
      applications,
      count: applications.length
    });
  } catch (error) {
    console.error('Get student applications error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Get application statistics
export const getApplicationStats = async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user.userId });
    
    const stats = {
      total: applications.length,
      applied: applications.filter(app => app.status === 'Applied').length,
      shortlisted: applications.filter(app => app.status === 'Shortlisted').length,
      interview: applications.filter(app => app.status === 'Interview').length,
      rejected: applications.filter(app => app.status === 'Rejected').length,
      selected: applications.filter(app => app.status === 'Selected').length
    };

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Get application stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Get recommended jobs for student
export const getRecommendedJobs = async (req, res) => {
  try {
    const student = await Student.findById(req.user.userId);
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    const recommendedJobs = await Job.find({
      department: { $in: [student.department, 'Any'] },
      minCGPA: { $lte: student.cgpa },
      graduationYear: student.graduationYear,
      isActive: true,
      applicationDeadline: { $gt: new Date() }
    })
    .populate('recruiter', 'companyName industry logo')
    .sort({ createdAt: -1 })
    .limit(10);

    res.json({
      success: true,
      jobs: recommendedJobs,
      count: recommendedJobs.length
    });
  } catch (error) {
    console.error('Get recommended jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};