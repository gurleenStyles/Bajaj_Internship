/**
 * Error Handler Middleware
 * Catches and formats all errors
 */

/**
 * Global error handler
 */
function errorHandler(err, req, res, next) {
  console.error('Error:', err);

  // Default error response
  const response = {
    is_success: false,
    error: 'Internal server error',
  };

  // Handle specific error types
  if (err.message) {
    // Don't expose internal errors to client in production
    if (process.env.NODE_ENV === 'development') {
      response.error = err.message;
    } else {
      // Safe error messages
      if (
        err.message.includes('API key') ||
        err.message.includes('rate limit') ||
        err.message.includes('timeout') ||
        err.message.includes('AI service')
      ) {
        response.error = err.message;
      }
    }
  }

  // Determine status code
  let statusCode = 500;
  if (err.statusCode) {
    statusCode = err.statusCode;
  } else if (err.message && err.message.includes('API key')) {
    statusCode = 503;
  }

  res.status(statusCode).json(response);
}

/**
 * 404 Not Found handler
 */
function notFoundHandler(req, res) {
  res.status(404).json({
    is_success: false,
    error: 'Endpoint not found',
  });
}

module.exports = {
  errorHandler,
  notFoundHandler,
};
