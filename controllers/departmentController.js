const DepartmentModel = require('../models/departmentModel');

// POST /departments - Create Department (no duplicates)
const createDepartment = async (req, res, next) => {
  try {
    const { departmentName } = req.body;

    const existing = await DepartmentModel.findByName(departmentName);
    if (existing) {
      return res.status(409).json({
        success: false,
        message: `Department '${departmentName}' already exists`
      });
    }

    const department = await DepartmentModel.create(departmentName);
    res.status(201).json({ success: true, data: department });
  } catch (err) {
    next(err);
  }
};

// GET /departments - List Departments
const getDepartments = async (req, res, next) => {
  try {
    const departments = await DepartmentModel.findAll();
    res.status(200).json({ success: true, count: departments.length, data: departments });
  } catch (err) {
    next(err);
  }
};

// PUT /departments/:id - Update Department
const updateDepartment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { departmentName } = req.body;

    const department = await DepartmentModel.findById(id);
    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }

    const duplicate = await DepartmentModel.findByName(departmentName);
    if (duplicate && duplicate.id !== Number(id)) {
      return res.status(409).json({
        success: false,
        message: `Department '${departmentName}' already exists`
      });
    }

    const updated = await DepartmentModel.update(id, departmentName);
    res.status(200).json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

// DELETE /departments/:id - Prevent deletion if employees exist
const deleteDepartment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const department = await DepartmentModel.findById(id);
    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }

    const employeeCount = await DepartmentModel.countEmployees(id);
    if (employeeCount > 0) {
      return res.status(409).json({
        success: false,
        message: `Cannot delete department - ${employeeCount} employee(s) are assigned to it`
      });
    }

    await DepartmentModel.delete(id);
    res.status(200).json({ success: true, message: 'Department deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { createDepartment, getDepartments, updateDepartment, deleteDepartment };
