const express = require('express');
const { check } = require('express-validator');
const { registerUser, loginUser, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Register a customer
router.post(
  '/register',
  [
    check('name', 'Full name is required to register').notEmpty().trim(),
    check('email', 'Please enter a valid electronic email address').isEmail().normalizeEmail(),
    check('password', 'Secure password should contain at least 6 alphanumeric characters').isLength({ min: 6 }),
    check('phone', 'Phone number must be a valid numeric sequence if entered').optional().isString()
  ],
  registerUser
);

// Authenticate a customer
router.post(
  '/login',
  [
    check('email', 'Email field is mandatory and must fit standard email syntax').isEmail().normalizeEmail(),
    check('password', 'Password field is mandatory to complete connection').exists()
  ],
  loginUser
);

// Retrieve individual user profile metadata
router.get('/profile', protect, getUserProfile);

module.exports = router;
// 
