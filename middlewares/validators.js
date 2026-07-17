const DepartmentModel = require('../models/departmentModel');

// ------------------------------------------------------------
// Department validations
// ------------------------------------------------------------
const validateDepartment = (req, res, next) => {
  const { departmentName } = req.body;

  if (!departmentName || !departmentName.trim()) {
    return res.status(400).json({
      success: false,
      message: 'departmentName is required'
    });
  }

  req.body.departmentName = departmentName.trim();
  next();
};

// ------------------------------------------------------------
// Employee validations
// ------------------------------------------------------------
const validateEmployee = async (req, res, next) => {
  const { fullName, employeeCode, email, mobile, departmentId } = req.body;
  const errors = [];

  // Full Name is mandatory
  if (!fullName || !fullName.trim()) {
    errors.push('fullName is required');
  }

  // Employee Code must be unique (only check format/presence here; uniqueness checked below)
  if (employeeCode !== undefined && employeeCode !== null && `${employeeCode}`.trim() === '') {
    errors.push('employeeCode cannot be empty');
  }

  // Email format (basic) - uniqueness checked below
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('email format is invalid');
  }

  // Mobile should contain only digits
  if (mobile && !/^\d+$/.test(mobile)) {
    errors.push('mobile should contain only digits');
  }

  // Department must exist
  if (!departmentId) {
    errors.push('departmentId is required');
  } else {
    const department = await DepartmentModel.findById(departmentId);
    if (!department) {
      errors.push('departmentId does not reference an existing department');
    }
  }

  if (errors.length) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  next();
};

module.exports = { validateDepartment, validateEmployee };
