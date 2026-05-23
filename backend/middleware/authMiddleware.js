const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Check for token in Auth header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'smartcart_super_secret_jwt_key_2026');

      // Get user from the token, omit password field
      req.user = await User.findById(decoded.id);
      
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'User associated with this token no longer exists.'
        });
      }

      next();
    } catch (error) {
      console.error('JWT Verification authentication failure:', error.message);
      return res.status(401).json({
        success: false,
        message: 'Not authorized, verification failed. Token is invalid or expired.'
      });
    }
  } else {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, authorization token is missing.'
    });
  }
};

module.exports = { protect };
