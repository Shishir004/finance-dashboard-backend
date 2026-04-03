const jwt = require('jsonwebtoken');
const User = require('../models/User.model');
const ApiError = require('../utils/ApiError');
const { JWT_SECRET, JWT_EXPIRES_IN, JWT_REFRESH_SECRET, JWT_REFRESH_EXPIRES_IN } = require('../config/env');

// ─── Token helpers ────────────────────────────────────────────────────────────

const generateAccessToken = (userId, role) =>
  jwt.sign({ id: userId, role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

const generateRefreshToken = (userId) =>
  jwt.sign({ id: userId }, JWT_REFRESH_SECRET, { expiresIn: JWT_REFRESH_EXPIRES_IN });

const generateTokenPair = (userId, role) => ({
  accessToken: generateAccessToken(userId, role),
  refreshToken: generateRefreshToken(userId),
});

// ─── Service methods ──────────────────────────────────────────────────────────

const register = async ({ name, email, password, role }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'An account with this email already exists.');
  }

  const user = await User.create({ name, email, password, role });
  const tokens = generateTokenPair(user._id, user.role);

  return { user: user.toSafeObject(), ...tokens };
};

const login = async ({ email, password }) => {
  // Explicitly select password since schema has select: false
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    // Deliberately vague — don't reveal whether email exists
    throw new ApiError(401, 'Invalid email or password.');
  }

  if (user.status === 'inactive') {
    throw new ApiError(403, 'Your account has been deactivated. Contact an admin.');
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const tokens = generateTokenPair(user._id, user.role);
  return { user: user.toSafeObject(), ...tokens };
};

const refreshAccessToken = async (refreshToken) => {
  let decoded;
  try {
    decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
  } catch {
    throw new ApiError(401, 'Invalid or expired refresh token.');
  }

  const user = await User.findById(decoded.id);
  if (!user || user.status === 'inactive') {
    throw new ApiError(401, 'User not found or inactive.');
  }

  return { accessToken: generateAccessToken(user._id, user.role) };
};

module.exports = { register, login, refreshAccessToken };
