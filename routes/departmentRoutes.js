const express = require('express');
const router = express.Router();
const {
  createDepartment,
  getDepartments,
  updateDepartment,
  deleteDepartment
} = require('../controllers/departmentController');
const { validateDepartment } = require('../middlewares/validators');

router.post('/', validateDepartment, createDepartment);
router.get('/', getDepartments);
router.put('/:id', validateDepartment, updateDepartment);
router.delete('/:id', deleteDepartment);

module.exports = router;
