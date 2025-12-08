import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const studentSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: function(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      },
      message: 'Please provide a valid email'
    }
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  role: {
    type: String,
    enum: ['student'],
    default: 'student',
    required: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  firstName: { 
    type: String, 
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  lastName: { 
    type: String, 
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  studentId: { 
    type: String, 
    required: [true, 'Student ID is required'], 
    unique: true,
    trim: true,
    uppercase: true
  },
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
      'Electronics Engineering'
    ]
  },
  graduationYear: { 
    type: Number, 
    required: [true, 'Graduation year is required'],
    min: [2024, 'Graduation year must be 2024 or later'],
    max: [2030, 'Graduation year must be 2030 or earlier']
  },
  cgpa: { 
    type: Number, 
    required: [true, 'CGPA is required'],
    min: [0, 'CGPA cannot be less than 0'],
    max: [4.0, 'CGPA cannot exceed 4.0']
  },
  skills: [{
    type: String,
    trim: true
  }],
  resume: { 
    type: String 
  },
  phone: {
    type: String,
    trim: true
  },
  address: {
    type: String,
    trim: true,
    maxlength: [200, 'Address cannot exceed 200 characters']
  },
  bio: {
    type: String,
    maxlength: [500, 'Bio cannot exceed 500 characters']
  },
  profilePicture: {
    type: String
  },
  resumeHeadline: {
    type: String,
    maxlength: [100, 'Resume headline cannot exceed 100 characters']
  },
  lastLogin: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { 
  timestamps: true
});

// Hash password before saving
studentSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Update updatedAt on save
studentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Compare password method
studentSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
studentSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  return user;
};

// Text index for search
studentSchema.index({ 
  firstName: 'text', 
  lastName: 'text', 
  skills: 'text', 
  department: 'text',
  resumeHeadline: 'text'
});

// Virtual for full name
studentSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

export default mongoose.model('Student', studentSchema);
