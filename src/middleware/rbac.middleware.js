const ApiError = require('../utils/ApiError');

/**
 * Role-Based Access Control guard.
 *
 * Usage:  authorize(PERMISSIONS.DELETE_RECORDS)
 *         authorize([ROLES.ADMIN, ROLES.ANALYST])
 *
 * Always place AFTER authenticate() — req.user must exist.
 */
const authorize = (allowedRoles) => (req, res, next) => {
  if (!req.user) {
    throw new ApiError(401, 'Authentication required.');
  }

  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

  if (!roles.includes(req.user.role)) {
    throw new ApiError(
      403,
      `Access denied. Required role: [${roles.join(', ')}]. Your role: ${req.user.role}`
    );
  }

  next();
};

module.exports = { authorize };
