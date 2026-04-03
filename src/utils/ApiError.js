/**
 * Custom error class that extends native Error.
 * Every thrown error in the app uses this — ensures
 * the global error handler always gets a consistent shape.
 */
class ApiError extends Error {
  constructor(statusCode, message, errors = [], stack = '') {
    super(message);
    this.statusCode = statusCode;
    this.message = message;
    this.success = false;
    this.errors = errors; // field-level validation errors array

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

module.exports = ApiError;
