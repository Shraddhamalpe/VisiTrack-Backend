const OTP = require('../models/OTP');
const Visitor = require('../models/Visitor');
const generateOTP = require('../utils/generateOTP');
const sendEmail = require('../config/email');

// @desc    Send OTP to visitor's email
// @route   POST /api/otp/send
// @access  Public
const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Generate a 6-digit OTP
    const otpValue = generateOTP();

    // Check if an OTP already exists for this email, if so update it, otherwise create new
    await OTP.findOneAndUpdate(
      { email },
      { otp: otpValue, createdAt: Date.now() },
      { upsert: true, new: true }
    );

    // Send the OTP via email
    const message = `Your One-Time Password (OTP) for Visitor Registration is: ${otpValue}\n\nThis OTP is valid for 5 minutes.`;
    
    await sendEmail({
      email,
      subject: 'Visitor Registration OTP',
      message,
    });

    res.status(200).json({ message: 'OTP sent successfully to email' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send OTP', error: error.message });
  }
};

// @desc    Verify OTP
// @route   POST /api/otp/verify
// @access  Public
const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: 'Email and OTP are required' });
    }

    // Find the OTP record
    const otpRecord = await OTP.findOne({ email });

    if (!otpRecord) {
      return res.status(400).json({ message: 'OTP expired or not found. Please request a new one.' });
    }

    // Verify if it matches
    if (otpRecord.otp !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    // Mark visitor as verified if they exist in the DB (optional logic)
    const visitor = await Visitor.findOne({ email });
    if (visitor) {
      visitor.isVerified = true;
      await visitor.save();
    }

    // Delete OTP after successful verification
    await OTP.deleteOne({ email });

    res.status(200).json({ message: 'OTP verified successfully', verified: true });
  } catch (error) {
    res.status(500).json({ message: 'Failed to verify OTP', error: error.message });
  }
};

module.exports = {
  sendOTP,
  verifyOTP,
};
