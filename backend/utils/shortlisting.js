import Application from '../models/Application.js';
import Student from '../models/Student.js';

export const autoShortlistCandidates = async (jobId) => {
  try {
    const job = await Job.findById(jobId);
    if (!job) {
      throw new Error('Job not found');
    }

    const applications = await Application.find({ 
      job: jobId, 
      status: 'Applied' 
    }).populate('student');

    const shortlisted = [];

    for (const application of applications) {
      const student = application.student;
      
      // Check eligibility criteria
      const meetsCGPA = student.cgpa >= job.minCGPA;
      const meetsDepartment = job.department === 'Any' || student.department === job.department;
      const meetsGraduation = student.graduationYear === job.graduationYear;
      
      // Check skills match
      const matchingSkills = student.skills.filter(skill => 
        job.skillsRequired.map(s => s.toLowerCase()).includes(skill.toLowerCase())
      );
      const skillsMatchRatio = job.skillsRequired.length > 0 ? 
        matchingSkills.length / job.skillsRequired.length : 1;
      
      // Auto-shortlist if meets all criteria
      if (meetsCGPA && meetsDepartment && meetsGraduation && skillsMatchRatio >= 0.5) {
        application.status = 'Shortlisted';
        application.shortlistedAt = new Date();
        await application.save();
        
        shortlisted.push(application._id);
      }
    }
    
    return shortlisted;
  } catch (error) {
    console.error('Auto-shortlisting error:', error);
    throw error;
  }
};

export const calculateMatchScore = (student, job) => {
  let score = 0;
  let maxScore = 100;

  // CGPA match (30 points)
  const cgpaScore = (student.cgpa / 4.0) * 30;
  score += cgpaScore;

  // Department match (20 points)
  if (student.department === job.department || job.department === 'Any') {
    score += 20;
  }

  // Graduation year match (10 points)
  if (student.graduationYear === job.graduationYear) {
    score += 10;
  }

  // Skills match (40 points)
  const matchingSkills = student.skills.filter(skill =>
    job.skillsRequired.map(s => s.toLowerCase()).includes(skill.toLowerCase())
  );
  const skillsScore = job.skillsRequired.length > 0 ?
    (matchingSkills.length / job.skillsRequired.length) * 40 : 40;
  score += skillsScore;

  return Math.round(score);
};