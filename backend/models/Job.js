import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Job title is required'],
    trim: true,
    maxlength: [100, 'Job title cannot exceed 100 characters']
  },
  description: { 
    type: String, 
    required: [true, 'Job description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  requirements: [{
    type: String,
    trim: true
  }],
  skillsRequired: [{
    type: String,
    trim: true
  }],
  department: { 
    type: String, 
    required: [true, 'Department is required'],
    enum: [
      'Computer Science', 
      'Electrical Engineering', 
      'Mechanical Engineering', 
      'Civil Engineering',
      'Chemical Engineering',
      'Business Administration',
      'Information Technology',
      'Electronics Engineering',
      'Any'
    ]
  },
  minCGPA: { 
    type: Number, 
    required: [true, 'Minimum CGPA is required'],
    min: [0, 'Minimum CGPA cannot be less than 0'],
    max: [4.0, 'Minimum CGPA cannot exceed 4.0']
  },
  graduationYear: { 
    type: Number, 
    required: [true, 'Graduation year is required'] 
  },
  location: { 
    type: String, 
    required: [true, 'Job location is required'],
    trim: true
  },
  jobType: { 
    type: String, 
    enum: ['Full-time', 'Part-time', 'Internship'],
    required: true 
  },
  salary: {
    min: {
      type: Number,
      required: [true, 'Minimum salary is required']
    },
    max: {
      type: Number,
      required: [true, 'Maximum salary is required']
    },
    currency: { 
      type: String, 
      default: 'USD' 
    }
  },
  recruiter: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Recruiter', 
    required: true 
  },
  applicationDeadline: { 
    type: Date, 
    required: [true, 'Application deadline is required'] 
  },
  isActive: { 
    type: Boolean, 
    default: true 
  },
  maxApplications: { 
    type: Number, 
    default: 100 
  },
  applicationsReceived: {
    type: Number,
    default: 0
  }
}, { 
  timestamps: true 
});

// Index for better query performance
jobSchema.index({ recruiter: 1, createdAt: -1 });
jobSchema.index({ department: 1, graduationYear: 1, minCGPA: 1 });
jobSchema.index({ isActive: 1, applicationDeadline: 1 });

// Virtual to check if job is still open
jobSchema.virtual('isOpen').get(function() {
  return this.isActive && new Date() < this.applicationDeadline;
});

export default mongoose.model('Job', jobSchema);