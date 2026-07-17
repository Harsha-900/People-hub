const { Parser } = require('json2csv');
const EmployeeModel = require('../models/employeeModel');

// POST /employees - Add Employee with validations
const createEmployee = async (req, res, next) => {
  try {
    const { employeeCode, fullName, email, mobile, departmentId, designation, salary, status } =
      req.body;

    if (employeeCode) {
      const existingCode = await EmployeeModel.findByEmployeeCode(employeeCode);
      if (existingCode) {
        return res
          .status(409)
          .json({ success: false, message: `employeeCode '${employeeCode}' already exists` });
      }
    }

    if (email) {
      const existingEmail = await EmployeeModel.findByEmail(email);
      if (existingEmail) {
        return res
          .status(409)
          .json({ success: false, message: `email '${email}' already exists` });
      }
    }

    const employee = await EmployeeModel.create({
      employeeCode,
      fullName,
      email,
      mobile,
      departmentId,
      designation,
      salary,
      status
    });

    res.status(201).json({ success: true, data: employee });
  } catch (err) {
    next(err);
  }
};

// GET /employees - Pagination, search, department filter, status filter
const getEmployees = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, departmentId, status } = req.query;

    const { rows, total } = await EmployeeModel.findAll({
      page: Number(page),
      limit: Number(limit),
      search,
      departmentId,
      status
    });

    res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit))
      }
    });
  } catch (err) {
    next(err);
  }
};

// GET /employees/export - Export employee data as CSV (Bonus)
// NOTE: defined before /:id in routes so 'export' is not treated as an :id param
const exportEmployees = async (req, res, next) => {
  try {
    const { search, departmentId, status } = req.query;
    const employees = await EmployeeModel.findAllForExport({ search, departmentId, status });

    const fields = [
      'id',
      'employeeCode',
      'fullName',
      'email',
      'mobile',
      'departmentName',
      'designation',
      'salary',
      'status',
      'createdAt'
    ];
    const parser = new Parser({ fields });
    const csv = parser.parse(employees);

    res.header('Content-Type', 'text/csv');
    res.attachment('employees.csv');
    res.status(200).send(csv);
  } catch (err) {
    next(err);
  }
};

// GET /employees/:id - Employee details with department name
const getEmployeeById = async (req, res, next) => {
  try {
    const employee = await EmployeeModel.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    res.status(200).json({ success: true, data: employee });
  } catch (err) {
    next(err);
  }
};

// PUT /employees/:id - Update Employee
const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { employeeCode, fullName, email, mobile, departmentId, designation, salary, status } =
      req.body;

    const employee = await EmployeeModel.findById(id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }

    if (employeeCode) {
      const existingCode = await EmployeeModel.findByEmployeeCode(employeeCode);
      if (existingCode && existingCode.id !== Number(id)) {
        return res
          .status(409)
          .json({ success: false, message: `employeeCode '${employeeCode}' already exists` });
      }
    }

    if (email) {
      const existingEmail = await EmployeeModel.findByEmail(email);
      if (existingEmail && existingEmail.id !== Number(id)) {
        return res
          .status(409)
          .json({ success: false, message: `email '${email}' already exists` });
      }
    }

    const updated = await EmployeeModel.update(id, {
      employeeCode: employeeCode ?? employee.employeeCode,
      fullName: fullName ?? employee.fullName,
      email: email ?? employee.email,
      mobile: mobile ?? employee.mobile,
      departmentId: departmentId ?? employee.departmentId,
      designation: designation ?? employee.designation,
      salary: salary ?? employee.salary,
      status: status ?? employee.status
    });

    res.status(200).json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

// PATCH /employees/:id/status - Activate/Deactivate Employee
const updateEmployeeStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Active', 'Inactive'].includes(status)) {
      return res
        .status(400)
        .json({ success: false, message: "status must be 'Active' or 'Inactive'" });
    }

    const employee = await EmployeeModel.findById(id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }

    const updated = await EmployeeModel.updateStatus(id, status);
    res.status(200).json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

// DELETE /employees/:id - Delete Employee
const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const employee = await EmployeeModel.findById(id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }

    await EmployeeModel.delete(id);
    res.status(200).json({ success: true, message: 'Employee deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// GET /dashboard - Employee and department statistics
const getDashboard = async (req, res, next) => {
  try {
    const stats = await EmployeeModel.getDashboardStats();
    res.status(200).json({ success: true, data: stats });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createEmployee,
  getEmployees,
  exportEmployees,
  getEmployeeById,
  updateEmployee,
  updateEmployeeStatus,
  deleteEmployee,
  getDashboard
};
