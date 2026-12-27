
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors());

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 5,
  ssl: {
  minVersion: 'TLSv1.2',
  rejectUnauthorized: true
}

 

});

db.query('SELECT 1', (err) => {
  if (err) {
    console.log('Database connection failed:', err.message);
  } else {
    console.log('MySQL connected successfully');
  }
});

app.get('/users', (req, res) => {
  const sql = 'SELECT * FROM users ORDER BY id ASC';

  db.query(sql, (err, result) => {
    if (err) {
      console.log('MYSQL ERROR:', err.message);

      return res.status(500).json({
        message: err.message
      });
    }

    res.json(result);
  });
});

// AWS and local server
const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});

