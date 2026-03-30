const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEnquiryConfirmation = async (enquiryData) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: enquiryData.email,
    subject: 'Enquiry Received - Confirmation',
    html: `
      <h2>Thank you for your enquiry!</h2>
      <p>Dear ${enquiryData.name},</p>
      <p>We have received your enquiry and will get back to you soon.</p>
      <h3>Your Details:</h3>
      <ul>
        <li><strong>Company:</strong> ${enquiryData.company || 'N/A'}</li>
        <li><strong>Name:</strong> ${enquiryData.name}</li>
        <li><strong>Email:</strong> ${enquiryData.email}</li>
        <li><strong>Country:</strong> ${enquiryData.country || 'N/A'}</li>
        <li><strong>Phone:</strong> ${enquiryData.phone || 'N/A'}</li>
        <li><strong>Message:</strong> ${enquiryData.message || 'N/A'}</li>
      </ul>
      <p>Best regards,<br>Your Company Team</p>
    `
  };

  return transporter.sendMail(mailOptions);
};

const sendAdminNotification = async (enquiryData) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.ADMIN_EMAIL,
    subject: 'New Enquiry Received',
    html: `
      <h2>New Enquiry Submitted</h2>
      <h3>Customer Details:</h3>
      <ul>
        <li><strong>Company:</strong> ${enquiryData.company || 'N/A'}</li>
        <li><strong>Name:</strong> ${enquiryData.name}</li>
        <li><strong>Email:</strong> ${enquiryData.email}</li>
        <li><strong>Country:</strong> ${enquiryData.country || 'N/A'}</li>
        <li><strong>Phone:</strong> ${enquiryData.phone || 'N/A'}</li>
        <li><strong>Message:</strong> ${enquiryData.message || 'N/A'}</li>
      </ul>
      <p><strong>Submitted at:</strong> ${new Date().toLocaleString()}</p>
    `
  };

  return transporter.sendMail(mailOptions);
};

module.exports = {
  sendEnquiryConfirmation,
  sendAdminNotification
};