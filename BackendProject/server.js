
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors());

// MySQL connection pool
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 5
});

// Test database connection
db.query('SELECT 1', (err) => {
  if (err) {
    console.log('Database connection failed:', err.message);
  } else {
    console.log('MySQL connected successfully');
  }
});

// GET all users
app.get('/users', (req, res) => {
  const sql = 'SELECT * FROM users ORDER BY id ASC';

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);

      return res.status(500).json({
        message: 'Failed to retrieve users'
      });
    }

    res.json(result);
  });
});

// Local development server
if (require.main === module) {
  app.listen(3000, () => {
    console.log('Server running on port 3000');
  });
}

// Export Express app for Vercel
module.exports = app;


