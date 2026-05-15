const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Staff = require('../models/Staff');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '30d',
  });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check Admin first
    let user = await Admin.findOne({ email });
    let role = 'admin';

    // Create default admin for testing if none exists
    if (!user && email === 'admin@visitrack.com' && password === 'password123') {
       user = await Admin.create({ email, password });
       role = 'admin';
    }

    // If not Admin, check Staff
    if (!user) {
      user = await Staff.findOne({ email });
      role = 'staff';
      
      // Create default staff for testing if none exists
      if (!user && email === 'staff@visitrack.com' && password === 'password123') {
         user = await Staff.create({ email, password });
         role = 'staff';
      }
    }

    if (user && (await user.matchPassword(password))) {
      res.json({
        id: user._id,
        email: user.email,
        role: role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = {
  authUser,
};
