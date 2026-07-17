# Evaluation Sheet: Backend Developer Take-Home Assessment
**Project:** People Hub API  
**Role:** Backend Developer (Node.js, Express.js, MySQL)  
**Assessor:** ______________________  
**Candidate Name:** ______________________  
**Date:** ______________________  

---

## Score Summary Table

| Criteria | Maximum Marks | Marks Obtained | Remarks |
| :--- | :---: | :---: | :--- |
| **1. Database Design** | 15 | | |
| **2. CRUD APIs** | 30 | | |
| **3. SQL Queries** | 15 | | |
| **4. Pagination & Search** | 15 | | |
| **5. Validation** | 10 | | |
| **6. Error Handling** | 10 | | |
| **7. Folder Structure & Code Quality** | 5 | | |
| **8. Bonus (CSV Export)** | 10 | | |
| **Total Marks** | **110** | | |

---

## Detailed Evaluation Rubric & Checklist

### 1. Database Design (Max: 15 Marks)
*Assesses the layout, relationships, and constraints in the MySQL schema.*

- [ ] **Table Structures (5 Marks):** `departments` and `employees` tables match the specified columns, data types, and primary keys exactly.
- [ ] **Constraints & Relations (5 Marks):** Proper `UNIQUE` constraints are set on `employeeCode` and `email`. A foreign key connects `employees.departmentId` to `departments.id`.
- [ ] **Data Integrity (5 Marks):** Uses appropriate datatypes (e.g., `DECIMAL(10,2)` for salary, `ENUM('Active', 'Inactive')` for status, and automatic timestamps for `createdAt`).
- *Reference Code:* [sql/schema.sql](file:///c:/Users/V.Harsha%20Vardhan/Downloads/people-hub/sql/schema.sql)

---

### 2. CRUD APIs (Max: 30 Marks)
*Assesses the completeness and functionality of all REST endpoints.*

- [ ] **Department Management (10 Marks):**
  - POST `/departments` (Create department with duplicate check)
  - GET `/departments` (List departments)
  - PUT `/departments/:id` (Update department name)
  - DELETE `/departments/:id` (Prevent deletion if employees exist)
- [ ] **Employee Management (15 Marks):**
  - POST `/employees` (Add employee with validation checks)
  - GET `/employees` (List employees with search/filter/pagination)
  - GET `/employees/:id` (Get detailed employee info)
  - PUT `/employees/:id` (Update employee details)
  - DELETE `/employees/:id` (Delete employee)
  - PATCH `/employees/:id/status` (Toggle Active/Inactive)
- [ ] **Dashboard API (5 Marks):**
  - GET `/dashboard` returns correct counts (total, active, inactive), average salary, and employees per department.
- *Reference Codes:* 
  - [controllers/departmentController.js](file:///c:/Users/V.Harsha%20Vardhan/Downloads/people-hub/controllers/departmentController.js)
  - [controllers/employeeController.js](file:///c:/Users/V.Harsha%20Vardhan/Downloads/people-hub/controllers/employeeController.js)

---

### 3. SQL Queries (Max: 15 Marks)
*Assesses the efficiency and correctness of SQL logic.*

- [ ] **Relationship Joins (5 Marks):** Correctly joins the `departments` table when fetching employee details (`GET /employees` and `GET /employees/:id`) to include `departmentName` instead of just raw IDs.
- [ ] **Aggregation (5 Marks):** Efficiently aggregates statistics in the dashboard query (e.g., `COUNT`, `AVG`, `GROUP BY`).
- [ ] **Sanitization (5 Marks):** Uses prepared statements and parameter binding (`?`) in all queries to prevent SQL Injection vulnerabilities.
- *Reference Codes:* 
  - [models/departmentModel.js](file:///c:/Users/V.Harsha%20Vardhan/Downloads/people-hub/models/departmentModel.js)
  - [models/employeeModel.js](file:///c:/Users/V.Harsha%20Vardhan/Downloads/people-hub/models/employeeModel.js)

---

### 4. Pagination & Search (Max: 15 Marks)
*Assesses the execution of filters, text search, and pagination.*

- [ ] **Offset Pagination (5 Marks):** Correctly calculates and appends `LIMIT` and `OFFSET` for employee listing, returning total record count and total pages.
- [ ] **Free-Text Search (5 Marks):** Performs a case-insensitive search (`LIKE`) matching keyword against `fullName`, `email`, and `employeeCode`.
- [ ] **Filter Conditions (5 Marks):** Dynamic filters correctly narrow results by `departmentId` and `status`.
- *Reference Code:* [models/employeeModel.js (findAll)](file:///c:/Users/V.Harsha%20Vardhan/Downloads/people-hub/models/employeeModel.js#L71-L108)

---

### 5. Validation (Max: 10 Marks)
*Assesses validation of incoming payloads before database persistence.*

- [ ] **Required Fields & Types (5 Marks):** Rejects requests missing `fullName` or `departmentId`. Validates that `mobile` contains only numeric characters.
- [ ] **Uniqueness & Reference Checks (5 Marks):** Checks if `employeeCode` and `email` are already in use, and verifies that `departmentId` references a valid department in the database.
- *Reference Code:* [middlewares/validators.js](file:///c:/Users/V.Harsha%20Vardhan/Downloads/people-hub/middlewares/validators.js)

---

### 6. Error Handling (Max: 10 Marks)
*Assesses response format and error propagation.*

- [ ] **Centralized Middleware (5 Marks):** Standardized handling of all errors via Express error-handling middleware. No raw server exceptions leaked to clients.
- [ ] **Database Exception Translation (5 Marks):** Explicitly handles common database failures (e.g. duplicate keys, foreign key violations) and returns descriptive HTTP status codes (e.g., `409 Conflict`) and neat error messages.
- *Reference Code:* [middlewares/errorHandler.js](file:///c:/Users/V.Harsha%20Vardhan/Downloads/people-hub/middlewares/errorHandler.js)

---

### 7. Folder Structure & Code Quality (Max: 5 Marks)
*Assesses organization, clean formatting, and industry standards.*

- [ ] **MVC separation:** Clean partition of concerns into routes, controllers, models, configuration, and middlewares.
- [ ] **Environment variables:** Uses `.env` configuration for sensitive database credentials.
- [ ] **Code Readability:** Well-structured, concise Javascript code with clean indentation and helpful documentation.

---

### 8. Bonus (Max: 10 Marks)
*Assesses extra credit features.*

- [ ] **CSV Exporter (10 Marks):** Successful implementation of `GET /employees/export`, applying the search and filter query parameters to output a downloadable CSV stream using standard headers.
- *Reference Code:* [controllers/employeeController.js (exportEmployees)](file:///c:/Users/V.Harsha%20Vardhan/Downloads/people-hub/controllers/employeeController.js#L75-L101)

---

## Assessor Notes & Feedback

\
\
\
\
\
**Final Score:** ______ / 110  
**Status:** [  ] Pass  [  ] Fail  
**Signature:** ______________________
