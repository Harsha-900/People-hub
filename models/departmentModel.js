const pool = require('../config/db');

const DepartmentModel = {
  // Find a department by exact name (case-insensitive) - used for duplicate checks
  async findByName(departmentName) {
    const [rows] = await pool.query(
      'SELECT * FROM departments WHERE LOWER(departmentName) = LOWER(?)',
      [departmentName]
    );
    return rows[0];
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM departments WHERE id = ?', [id]);
    return rows[0];
  },

  async create(departmentName) {
    const [result] = await pool.query(
      'INSERT INTO departments (departmentName) VALUES (?)',
      [departmentName]
    );
    return this.findById(result.insertId);
  },

  async findAll() {
    const [rows] = await pool.query('SELECT * FROM departments ORDER BY departmentName ASC');
    return rows;
  },

  async update(id, departmentName) {
    await pool.query('UPDATE departments SET departmentName = ? WHERE id = ?', [
      departmentName,
      id
    ]);
    return this.findById(id);
  },

  async delete(id) {
    await pool.query('DELETE FROM departments WHERE id = ?', [id]);
  },

  // Count employees currently linked to a department - used to block deletion
  async countEmployees(departmentId) {
    const [rows] = await pool.query(
      'SELECT COUNT(*) AS count FROM employees WHERE departmentId = ?',
      [departmentId]
    );
    return rows[0].count;
  }
};

module.exports = DepartmentModel;
