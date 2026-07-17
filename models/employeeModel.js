const pool = require('../config/db');

const EmployeeModel = {
  async findByEmployeeCode(employeeCode) {
    const [rows] = await pool.query('SELECT * FROM employees WHERE employeeCode = ?', [
      employeeCode
    ]);
    return rows[0];
  },

  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM employees WHERE email = ?', [email]);
    return rows[0];
  },

  async findById(id) {
    const [rows] = await pool.query(
      `SELECT e.*, d.departmentName
       FROM employees e
       LEFT JOIN departments d ON e.departmentId = d.id
       WHERE e.id = ?`,
      [id]
    );
    return rows[0];
  },

  async create(employee) {
    const { employeeCode, fullName, email, mobile, departmentId, designation, salary, status } =
      employee;
    const [result] = await pool.query(
      `INSERT INTO employees
        (employeeCode, fullName, email, mobile, departmentId, designation, salary, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        employeeCode,
        fullName,
        email || null,
        mobile || null,
        departmentId,
        designation || null,
        salary || null,
        status || 'Active'
      ]
    );
    return this.findById(result.insertId);
  },

  async update(id, employee) {
    const { employeeCode, fullName, email, mobile, departmentId, designation, salary, status } =
      employee;
    await pool.query(
      `UPDATE employees SET
        employeeCode = ?, fullName = ?, email = ?, mobile = ?,
        departmentId = ?, designation = ?, salary = ?, status = ?
       WHERE id = ?`,
      [employeeCode, fullName, email, mobile, departmentId, designation, salary, status, id]
    );
    return this.findById(id);
  },

  async updateStatus(id, status) {
    await pool.query('UPDATE employees SET status = ? WHERE id = ?', [status, id]);
    return this.findById(id);
  },

  async delete(id) {
    await pool.query('DELETE FROM employees WHERE id = ?', [id]);
  },

  // Supports pagination, free-text search (name/email/code), department filter, status filter
  async findAll({ page = 1, limit = 10, search, departmentId, status }) {
    const offset = (page - 1) * limit;
    const conditions = [];
    const params = [];

    if (search) {
      conditions.push('(e.fullName LIKE ? OR e.email LIKE ? OR e.employeeCode LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term, term);
    }
    if (departmentId) {
      conditions.push('e.departmentId = ?');
      params.push(departmentId);
    }
    if (status) {
      conditions.push('e.status = ?');
      params.push(status);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const [rows] = await pool.query(
      `SELECT e.*, d.departmentName
       FROM employees e
       LEFT JOIN departments d ON e.departmentId = d.id
       ${whereClause}
       ORDER BY e.id DESC
       LIMIT ? OFFSET ?`,
      [...params, Number(limit), Number(offset)]
    );

    const [countRows] = await pool.query(
      `SELECT COUNT(*) AS total FROM employees e ${whereClause}`,
      params
    );

    return { rows, total: countRows[0].total };
  },

  // Same filters as findAll but no pagination - used for CSV export
  async findAllForExport({ search, departmentId, status }) {
    const conditions = [];
    const params = [];

    if (search) {
      conditions.push('(e.fullName LIKE ? OR e.email LIKE ? OR e.employeeCode LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term, term);
    }
    if (departmentId) {
      conditions.push('e.departmentId = ?');
      params.push(departmentId);
    }
    if (status) {
      conditions.push('e.status = ?');
      params.push(status);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const [rows] = await pool.query(
      `SELECT e.id, e.employeeCode, e.fullName, e.email, e.mobile,
              d.departmentName, e.designation, e.salary, e.status, e.createdAt
       FROM employees e
       LEFT JOIN departments d ON e.departmentId = d.id
       ${whereClause}
       ORDER BY e.id ASC`,
      params
    );
    return rows;
  },

  async getDashboardStats() {
    const [[{ totalEmployees }]] = await pool.query(
      'SELECT COUNT(*) AS totalEmployees FROM employees'
    );
    const [[{ activeEmployees }]] = await pool.query(
      "SELECT COUNT(*) AS activeEmployees FROM employees WHERE status = 'Active'"
    );
    const [[{ inactiveEmployees }]] = await pool.query(
      "SELECT COUNT(*) AS inactiveEmployees FROM employees WHERE status = 'Inactive'"
    );
    const [[{ totalDepartments }]] = await pool.query(
      'SELECT COUNT(*) AS totalDepartments FROM departments'
    );
    const [employeesPerDepartment] = await pool.query(
      `SELECT d.id AS departmentId, d.departmentName, COUNT(e.id) AS employeeCount
       FROM departments d
       LEFT JOIN employees e ON e.departmentId = d.id
       GROUP BY d.id, d.departmentName
       ORDER BY d.departmentName ASC`
    );
    const [[{ averageSalary }]] = await pool.query(
      'SELECT ROUND(AVG(salary), 2) AS averageSalary FROM employees'
    );

    return {
      totalEmployees,
      activeEmployees,
      inactiveEmployees,
      totalDepartments,
      averageSalary: averageSalary || 0,
      employeesPerDepartment
    };
  }
};

module.exports = EmployeeModel;
