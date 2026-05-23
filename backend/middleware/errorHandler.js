const errorHandler = (err, req, res, next) => {
  // Log the stack for developers
  console.error('Error Stack Trace:', err);

  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'An unexpected server error occurred.';

  // Mongoose invalid Object ID
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 400;
    message = `Invalid database resource identifier format: ${err.value}`;
  }

  // Mongoose duplicate unique key (e.g. registered email repeating)
  if (err.code === 11000) {
    statusCode = 400;
    const duplicatedFields = Object.keys(err.keyValue || {}).join(', ');
    message = `Duplicate entry found. The following field(s) must be unique: ${duplicatedFields}`;
  }

  // Mongoose schema validation entries failing
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(', ');
  }

  // JWT Error catches
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid secure signature. JWT token validation failed.';
  }
  
  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Your session has expired. Please authenticate again.';
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack
  });
};

module.exports = errorHandler;
