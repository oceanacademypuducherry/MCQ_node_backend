const nodemailer = require("nodemailer");



const transporter = nodemailer.createTransport({
  service: "gmail", // or your email provider
  auth: {
    user: process.env.EMAIL_HOST_USER, // your email
    pass: process.env.EMAIL_HOST_PASSWORD  // app password if Gmail
  }
});

const sendOtpEmail = async (to, otp) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_HOST_USER,
      to,
      subject: "Your OTP Code",
      text: `Your OTP is ${otp}. It will expire in 5 minutes.`
    };

    await transporter.sendMail(mailOptions);
    console.log("OTP email sent to:", to);
  } catch (error) {
    console.error("Email sending error:", error);
    throw new Error("Email service failed");
  }
};

module.exports = { sendOtpEmail };
