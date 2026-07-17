const express = require('express');
const router = express.Router();
const {
  createEmployee,
  getEmployees,
  exportEmployees,
  getEmployeeById,
  updateEmployee,
  updateEmployeeStatus,
  deleteEmployee
} = require('../controllers/employeeController');
const { validateEmployee } = require('../middlewares/validators');

// IMPORTANT: /export must be declared before /:id, otherwise Express
// will treat "export" as an :id path parameter.
router.get('/export', exportEmployees);

router.post('/', validateEmployee, createEmployee);
router.get('/', getEmployees);
router.get('/:id', getEmployeeById);
router.put('/:id', validateEmployee, updateEmployee);
router.patch('/:id/status', updateEmployeeStatus);
router.delete('/:id', deleteEmployee);

module.exports = router;
