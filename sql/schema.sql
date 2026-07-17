-- ============================================================
-- People Hub API - Database Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS people_hub;
USE people_hub;

-- ------------------------------------------------------------
-- Table: departments
-- ------------------------------------------------------------
DROP TABLE IF EXISTS employees;
DROP TABLE IF EXISTS departments;

CREATE TABLE departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    departmentName VARCHAR(100) NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_department_name (departmentName)
);

-- ------------------------------------------------------------
-- Table: employees
-- ------------------------------------------------------------
CREATE TABLE employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employeeCode VARCHAR(20) UNIQUE,
    fullName VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    mobile VARCHAR(15),
    departmentId INT,
    designation VARCHAR(100),
    salary DECIMAL(10,2),
    status ENUM('Active','Inactive') DEFAULT 'Active',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (departmentId) REFERENCES departments(id)
);

-- ------------------------------------------------------------
-- Sample seed data (optional - useful for quick testing)
-- ------------------------------------------------------------
INSERT INTO departments (departmentName) VALUES
('Engineering'),
('Human Resources'),
('Finance');

INSERT INTO employees
(employeeCode, fullName, email, mobile, departmentId, designation, salary, status)
VALUES
('EMP001', 'Venkata Harsha Vardhan', 'harsha.vardhan@example.com', '9876543210', 1, 'Software Engineer', 55000.00, 'Active'),
('EMP002', 'Anusha Reddy', 'anusha.reddy@example.com', '9876543211', 1, 'Senior Software Engineer', 85000.00, 'Active'),
('EMP003', 'Srinivas Rao', 'srinivas.rao@example.com', '9876543212', 2, 'HR Executive', 40000.00, 'Active'),
('EMP004', 'Sai Lakshmi', 'sai.lakshmi@example.com', '9876543213', 3, 'Finance Analyst', 48000.00, 'Inactive');
