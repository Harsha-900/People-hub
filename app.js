require('dotenv').config();
const express = require('express');
const cors = require('cors');

const departmentRoutes = require('./routes/departmentRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const employeeController = require('./controllers/employeeController');
const { errorHandler, notFound } = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'People Hub API is running' });
});

// Routes
app.use('/departments', departmentRoutes);
app.use('/employees', employeeRoutes);

// Dashboard - Employee and department statistics
app.get('/dashboard', employeeController.getDashboard);

// 404 + centralized error handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 People Hub API running on http://localhost:${PORT}`);
});

module.exports = app;
