# People Hub API

A REST API built with **Node.js**, **Express.js**, and **MySQL** for managing departments and employees. Built as a Backend Developer Take-Home Assessment.

### Links
* **Live GitHub Repository:** [https://github.com/Harsha-900/People_Hub](https://github.com/Harsha-900/People_Hub)
* **Local Server API Base:** `http://localhost:3000`

## API Preview
![People Hub API Preview](api_preview.jpg)

---

## Tech Stack
- **Backend Framework:** Node.js + Express.js
- **Database:** MySQL (via `mysql2/promise` connection pool)
- **Data Export:** json2csv (for streaming CSV exports)

---

## Folder Structure
```text
people-hub/
├── app.js
├── package.json
├── .env.example
├── .gitignore
├── README.md
├── EVALUATION_SHEET.md
├── api_preview.jpg
├── config/
│   └── db.js
├── routes/
│   ├── departmentRoutes.js
│   └── employeeRoutes.js
├── controllers/
│   ├── departmentController.js
│   └── employeeController.js
├── models/
│   ├── departmentModel.js
│   └── employeeModel.js
├── middlewares/
│   ├── validators.js
│   └── errorHandler.js
├── sql/
│   └── schema.sql
└── People_Hub_API.postman_collection.json
```

---

## Setup Instructions

### 1. Prerequisites
- Node.js v16+
- MySQL 8+ (or MariaDB) running locally or remotely

### 2. Install Dependencies
Run the following command in the project root directory:
```bash
npm install
```

### 3. Create the Database Schema & Seed Data
Import the SQL script using your MySQL command line or any database client. This creates the database, defines tables, sets up relationships, and adds initial data for testing.
```bash
mysql -u root -p < sql/schema.sql
```

### 4. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your database credentials:
```bash
cp .env.example .env
```
Update `.env` configuration fields:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=people_hub
```

### 5. Run the Server
To run the server in development mode with automatic reload:
```bash
npm run dev
```
To run in production mode:
```bash
npm start
```
The API server will start on `http://localhost:3000`.

### 6. API Testing with Postman
Import the provided Postman collection file `People_Hub_API.postman_collection.json` into your Postman application. It contains premade requests for all routes with automated parameters.

---

## API Documentation

### Response Format

**Success Response:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error details",
  "errors": ["Optional specific validation error strings"]
}
```

---

### Department Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/departments` | Create a department (rejects case-insensitive duplicates) |
| **GET** | `/departments` | List all departments |
| **PUT** | `/departments/:id` | Update department name |
| **DELETE** | `/departments/:id` | Delete department (blocked if employees are assigned) |

#### POST /departments
- **Request Body:**
  ```json
  { "departmentName": "Engineering" }
  ```
- **Responses:**
  - `201 Created` on success.
  - `400 Bad Request` if `departmentName` is empty.
  - `409 Conflict` if department already exists.

#### DELETE /departments/:id
- **Responses:**
  - `200 OK` on successful deletion.
  - `404 Not Found` if department does not exist.
  - `409 Conflict` if employees are currently linked to this department.

---

### Employee Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/employees` | Add a new employee with validation |
| **GET** | `/employees` | List employees with pagination, search, and filters |
| **GET** | `/employees/export` | Export filtered employee list as a CSV file |
| **GET** | `/employees/:id` | Retrieve employee details including department name |
| **PUT** | `/employees/:id` | Update employee information |
| **PATCH** | `/employees/:id/status` | Activate or deactivate employee status |
| **DELETE** | `/employees/:id` | Delete employee record |

#### POST /employees
- **Request Body:**
  ```json
  {
    "employeeCode": "EMP005",
    "fullName": "Venkata Ramana",
    "email": "venkata.ramana@gmail.com",
    "mobile": "9876500000",
    "departmentId": 1,
    "designation": "QA Engineer",
    "salary": 45000.00,
    "status": "Active"
  }
  ```
- **Validations Enforced:**
  - `fullName` is mandatory.
  - `employeeCode` must be unique (`409` if duplicate).
  - `email` must be unique and have a valid email format.
  - `mobile` must contain only digits.
  - `departmentId` must match an existing department in the database.

#### GET /employees (Pagination, Search & Filter)
- **Query Parameters (Optional):**
  - `page` (default: `1`)
  - `limit` (default: `10`)
  - `search` (searches within `fullName`, `email`, and `employeeCode`)
  - `departmentId` (filters by department database ID)
  - `status` (`Active` or `Inactive`)
- **Example Response:**
  ```json
  {
    "success": true,
    "data": [
      {
        "id": 1,
        "employeeCode": "EMP001",
        "fullName": "Venkata Harsha Vardhan",
        "email": "harsha.vardhan@gmail.com",
        "mobile": "9876543210",
        "departmentId": 1,
        "designation": "Software Engineer",
        "salary": "55000.00",
        "status": "Active",
        "createdAt": "2026-07-17 19:14:11",
        "departmentName": "Engineering"
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "limit": 10,
      "totalPages": 1
    }
  }
  ```

#### GET /employees/export
- Accepts same query parameters (`search`, `departmentId`, `status`) as GET `/employees`.
- Streams a downloadable CSV file (`employees.csv`) containing the filtered records.

#### PATCH /employees/:id/status
- **Request Body:**
  ```json
  { "status": "Inactive" }
  ```
- Rejects any values other than `"Active"` or `"Inactive"` with `400 Bad Request`.

---

### Dashboard Endpoint

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/dashboard` | Retrieve statistics summary for employees and departments |

- **Response Example:**
  ```json
  {
    "success": true,
    "data": {
      "totalEmployees": 4,
      "activeEmployees": 3,
      "inactiveEmployees": 1,
      "totalDepartments": 3,
      "averageSalary": 57000,
      "employeesPerDepartment": [
        { "departmentId": 1, "departmentName": "Engineering", "employeeCount": 2 },
        { "departmentId": 2, "departmentName": "Human Resources", "employeeCount": 1 },
        { "departmentId": 3, "departmentName": "Finance", "employeeCount": 1 }
      ]
    }
  }
  ```

---

## Error Handling & Integrity
- **Centralized Handling:** Uncaught exceptions and database query errors are routed to the central middleware (`middlewares/errorHandler.js`).
- **Database Driver Translators:** Automatically maps database-specific driver codes (e.g., `ER_DUP_ENTRY` for duplicates, `ER_ROW_IS_REFERENCED_2` for delete blockages) into clear, standardized HTTP messages.
- **Race Condition Prevention:** Duplicate department names are checked at the application route level and enforced by database unique keys for data-level integrity.

---

## Evaluation Sheet
The grading checklist for this take-home assessment is available in the root folder: **[EVALUATION_SHEET.md](EVALUATION_SHEET.md)**.
