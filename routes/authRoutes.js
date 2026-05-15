const express = require('express');
const router = express.Router();
const { authUser } = require('../controllers/authController');

// Route to authenticate user
router.post('/login', authUser);

module.exports = router;
