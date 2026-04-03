/**
 * Wraps any async route handler and forwards errors to Express's
 * next() — so we never need try/catch inside controllers.
 *
 * Usage:  router.get('/path', asyncHandler(myController))
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
