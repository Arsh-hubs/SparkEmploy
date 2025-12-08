import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Student from '../models/Student.js';
import Recruiter from '../models/Recruiter.js';

// Generate JWT Token
const generateToken = (userId, role) => {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Student Registration
export const registerStudent = async (req, res) => {
  try {
    const { 
      email, 
      password, 
      firstName, 
      lastName, 
      studentId, 
      department, 
      graduationYear, 
      cgpa, 
      skills, 
      phone 
    } = req.body;

    // Check if student already exists by email
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered as student'
      });
    }

    // Check if email is used by recruiter
    const existingRecruiter = await Recruiter.findOne({ email });
    if (existingRecruiter) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered as recruiter'
      });
    }

    // Check if student ID is unique
    const existingStudentById = await Student.findOne({ studentId });
    if (existingStudentById) {
      return res.status(400).json({
        success: false,
        message: 'Student ID already exists'
      });
    }

    // Create new student
    const student = new Student({
      email,
      password,
      firstName,
      lastName,
      studentId: studentId.toUpperCase(),
      department,
      graduationYear,
      cgpa,
      skills: Array.isArray(skills) ? skills : skills.split(',').map(skill => skill.trim()).filter(skill => skill),
      phone,
      role: 'student'
    });

    await student.save();

    // Generate token
    const token = generateToken(student._id, student.role);

    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      token,
      user: student
    });

  } catch (error) {
    console.error('Student registration error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email or Student ID already exists'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Recruiter Registration
export const registerRecruiter = async (req, res) => {
  try {
    const { 
      email, 
      password, 
      companyName, 
      contactPerson, 
      phone, 
      companySize, 
      industry, 
      website, 
      description 
    } = req.body;

    // Check if recruiter already exists
    const existingRecruiter = await Recruiter.findOne({ email });
    if (existingRecruiter) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered as recruiter'
      });
    }

    // Also check if email is used by student or admin
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered as student'
      });
    }

    const recruiter = new Recruiter({
      email,
      password,
      companyName,
      contactPerson,
      phone,
      companySize,
      industry,
      website,
      description,
      role: 'recruiter'
    });

    await recruiter.save();

    const token = generateToken(recruiter._id, recruiter.role);

    res.status(201).json({
      success: true,
      message: 'Recruiter registered successfully',
      token,
      user: recruiter
    });

  } catch (error) {
    console.error('Recruiter registration error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: 'Email, password, and role are required'
      });
    }

    let user = null;
    if (role === 'admin') {
      user = await User.findOne({ email, role: 'admin' });
    } else if (role === 'student') {
      user = await Student.findOne({ email, role: 'student' });
    } else if (role === 'recruiter') {
      user = await Recruiter.findOne({ email, role: 'recruiter' });
    } else {
      return res.status(400).json({
        success: false,
        message: 'Invalid role'
      });
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated. Please contact admin.'
      });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = generateToken(user._id, user.role);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Get current user
export const getCurrentUser = async (req, res) => {
  try {
    const { userId, role } = req.user;
    let user = null;

    // Find user in the appropriate collection based on role
    if (role === 'admin') {
      user = await User.findById(userId);
    } else if (role === 'student') {
      user = await Student.findById(userId);
    } else if (role === 'recruiter') {
      user = await Recruiter.findById(userId);
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user
    });

  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};