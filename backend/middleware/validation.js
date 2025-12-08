import validator from 'validator';

export const validateStudentRegistration = (req, res, next) => {
  const { email, password, firstName, lastName, studentId, department, graduationYear, cgpa } = req.body;

  // Check required fields
  if (!email || !password || !firstName || !lastName || !studentId || !department || !graduationYear || !cgpa) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required'
    });
  }

  // Validate email
  if (!validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address'
    });
  }

  // Validate institutional email (basic check)
  if (!email.includes('.edu') && !email.includes('@university') && !email.includes('@college')) {
    return res.status(400).json({
      success: false,
      message: 'Please use your institutional email address'
    });
  }

  // Validate password length
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long'
    });
  }

  // Validate CGPA
  if (cgpa < 0 || cgpa > 4.0) {
    return res.status(400).json({
      success: false,
      message: 'CGPA must be between 0 and 4.0'
    });
  }

  // Validate graduation year
  const currentYear = new Date().getFullYear();
  if (graduationYear < currentYear || graduationYear > currentYear + 5) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid graduation year'
    });
  }

  next();
};

export const validateRecruiterRegistration = (req, res, next) => {
  const { email, password, companyName, contactPerson } = req.body;

  if (!email || !password || !companyName || !contactPerson) {
    return res.status(400).json({
      success: false,
      message: 'Company name, contact person, email, and password are required'
    });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address'
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long'
    });
  }

  next();
};