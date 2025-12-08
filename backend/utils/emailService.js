import nodemailer from 'nodemailer';

// Create transporter (configure with your email service)
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendEmail = async (to, subject, html) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      html
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent to ${to}`);
  } catch (error) {
    console.error('Email sending error:', error);
    throw error;
  }
};

export const sendApplicationConfirmation = async (studentEmail, jobTitle, companyName) => {
  const subject = `Application Confirmation - ${jobTitle}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">Application Submitted Successfully!</h2>
      <p>Dear Student,</p>
      <p>Your application for the position of <strong>${jobTitle}</strong> at <strong>${companyName}</strong> has been received.</p>
      <p>We will review your application and get back to you soon.</p>
      <br>
      <p>Best regards,<br><strong>SparkEmploy Team</strong></p>
    </div>
  `;

  await sendEmail(studentEmail, subject, html);
};

export const sendShortlistNotification = async (studentEmail, jobTitle, companyName) => {
  const subject = `Congratulations! You've been shortlisted - ${jobTitle}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #059669;">Congratulations! 🎉</h2>
      <p>Dear Student,</p>
      <p>We are pleased to inform you that your application for <strong>${jobTitle}</strong> at <strong>${companyName}</strong> has been shortlisted!</p>
      <p>The recruiter will contact you soon for the next steps in the selection process.</p>
      <br>
      <p>Best regards,<br><strong>SparkEmploy Team</strong></p>
    </div>
  `;

  await sendEmail(studentEmail, subject, html);
};
