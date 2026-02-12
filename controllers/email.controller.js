const { sendOtpEmail } = require("../services/email.service");

const SERVICE_KEY = process.env.SERVICE_KEY;

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const serviceKey = req.headers["x-service-key"];

    // 🔐 Secure internal request
    if (serviceKey !== SERVICE_KEY) {
      return res.status(401).json({ message: "Unauthorized request" });
    }

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // ✅ Generate OTP as STRING
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    console.log("Generated OTP:", otp);

    // Send email
    await sendOtpEmail(email, otp);

    // Return OTP to Django (internal use only)
    return res.status(200).json({
      message: "OTP sent successfully",
      otp: otp
    });

  } catch (error) {
    console.error("Forgot Password Error:", error);

    return res.status(500).json({
      message: "Email sending failed",
      error: error.message
    });
  }
};

module.exports = { forgotPassword };
