/**
 * Wraps every successful response in a consistent envelope.
 * Frontend always knows exactly where to find data, message, and status.
 */
class ApiResponse {
  constructor(statusCode, data, message = 'Success') {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }
}

module.exports = ApiResponse;
