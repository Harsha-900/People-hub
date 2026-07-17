// Central error handler - catches errors passed via next(err) or thrown in async routes
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  // MySQL duplicate entry error
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      success: false,
      message: 'Duplicate entry - a record with this value already exists'
    });
  }

  // MySQL foreign key constraint error (e.g. deleting a department in use)
  if (err.code === 'ER_ROW_IS_REFERENCED_2' || err.code === 'ER_ROW_IS_REFERENCED') {
    return res.status(409).json({
      success: false,
      message: 'Cannot complete this action - record is referenced by other data'
    });
  }

  // MySQL bad field / no such table etc.
  if (err.code && err.code.startsWith('ER_')) {
    return res.status(500).json({
      success: false,
      message: 'Database error',
      detail: err.sqlMessage || err.message
    });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
};

// 404 handler for unmatched routes
const notFound = (req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
};

module.exports = { errorHandler, notFound };
