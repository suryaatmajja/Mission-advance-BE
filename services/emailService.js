const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: process.env.MAIL_PORT,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

const sendVerificationEmail = async (email, token) => {
  const verificationUrl = `http://localhost:3001/api/auth/verify-email?token=${token}`;

  await transporter.sendMail({
    from: '"My App" <no-reply@myapp.com>',
    to: email,
    subject: "Verifikasi Email Akun Anda",
    html: `
      <h2>Verifikasi Email</h2>
      <p>Klik link berikut untuk aktifkan akun:</p>
      <a href="${verificationUrl}">${verificationUrl}</a>
    `,
  });
};

module.exports = sendVerificationEmail;
