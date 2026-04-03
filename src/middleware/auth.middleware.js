const jwt = require('jsonwebtoken');
const User = require('../models/User.model');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { JWT_SECRET } = require('../config/env');

/**
 * Verifies the Bearer token from Authorization header,
 * loads the user from DB, and attaches it to req.user.
 * Fails fast with 401 if anything is wrong.
 */
const authenticate = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new ApiError(401, 'Authentication required. No token provided.');
  }

  const token = authHeader.split(' ')[1];

  let decoded;
  try {
    decoded = jwt.verify(token, JWT_SECRET);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw new ApiError(401, 'Token has expired. Please log in again.');
    }
    throw new ApiError(401, 'Invalid token. Please log in again.');
  }

  // Fetch fresh user data — catches deactivated accounts even with valid tokens
  const user = await User.findById(decoded.id).select('-password');

  if (!user) {
    throw new ApiError(401, 'User no longer exists.');
  }

  if (user.status === 'inactive') {
    throw new ApiError(403, 'Your account has been deactivated. Contact an admin.');
  }

  req.user = user; // Attach to request for downstream use
  next();
});

module.exports = { authenticate };
