/**
 * Middleware to handle 404 Not Found errors. If a request reaches this middleware
 * it means no route matched the request. It sets the status to 404 and
 * passes an error to the next middleware.
 */
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

/**
 * Generic error handling middleware. It formats the error response and ensures
 * that a proper status code is sent back. If the status code is still 200
 * (meaning something forgot to set it) it defaults to 500.
 */
const errorHandler = (err, req, res, next) => {
  // If a status has not already been set, default to 500 (Internal Server Error)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    // Only include the stack trace in development mode for better debugging
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = {
  notFound,
  errorHandler,
};