import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  job: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Job', 
    required: true 
  },
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Student', 
    required: true 
  },
  status: {
    type: String,
    enum: ['Applied', 'Shortlisted', 'Interview', 'Rejected', 'Selected'],
    default: 'Applied'
  },
  appliedAt: { 
    type: Date, 
    default: Date.now 
  },
  coverLetter: {
    type: String,
    maxlength: [1000, 'Cover letter cannot exceed 1000 characters']
  },
  resume: {
    type: String
  },
  interviewDate: {
    type: Date
  },
  interviewLink: {
    type: String
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  shortlistedAt: {
    type: Date
  },
  rejectedAt: {
    type: Date
  },
  selectedAt: {
    type: Date
  }
});

// Ensure one application per job per student
applicationSchema.index({ job: 1, student: 1 }, { unique: true });

// Index for faster queries
applicationSchema.index({ student: 1, status: 1 });
applicationSchema.index({ job: 1, status: 1 });
applicationSchema.index({ appliedAt: -1 });

// Pre-save middleware to update timestamps based on status
applicationSchema.pre('save', function(next) {
  if (this.isModified('status')) {
    const now = new Date();
    
    switch (this.status) {
      case 'Shortlisted':
        this.shortlistedAt = now;
        break;
      case 'Rejected':
        this.rejectedAt = now;
        break;
      case 'Selected':
        this.selectedAt = now;
        break;
    }
  }
  next();
});

export default mongoose.model('Application', applicationSchema);