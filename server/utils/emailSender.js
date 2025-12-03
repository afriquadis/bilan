const nodemailer = require('nodemailer');

function createTransport() {
  // Example SMTP configuration; replace with your provider
  // For Gmail, you must use an App Password (2FA) or OAuth2
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER || 'afriquadis@gmail.com',
      pass: process.env.SMTP_PASS || 'app-password-here'
    }
  });
}

/**
 * Send ordonnance PDF as attachment
 * @param {string} toEmail
 * @param {string} pdfPath
 */
async function sendOrdonnanceEmail(toEmail, pdfPath) {
  const transporter = createTransport();
  const fromEmail = process.env.EMAIL_SENDER || 'afriquadis@gmail.com';
  const info = await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    subject: 'Ordonnance médicale AFRIQUADIS',
    text: 'Veuillez trouver votre ordonnance médicale en pièce jointe.',
    attachments: [{ filename: 'ordonnance.pdf', path: pdfPath }]
  });
  return info;
}

module.exports = { sendOrdonnanceEmail };


