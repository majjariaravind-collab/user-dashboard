const express = require('express');
const cors = require('cors');
const app = express();
const mysql = require('mysql2');
app.use(express.json());
app.use(cors());
const db = mysql.createConnection({
  host:'localhost',
  user:'root',
  password:'root',
  database:'user_dashboard'
});

db.connect((err)=>{
  if(err){
    console.log('Database connection failed:',err);
    return;
  }
  console.log('MYSQL connected successfully Aravind');
});

app.get('/users',(req,res)=>{
  const sql = 'SELECT * FROM users ORDER BY id ASC';
  db.query(sql,(err,result)=>{
    if(err){
      console.log(err);
      return res.status(500).json({
        message:'Failed to retrieve users'
      });
    }
    res.json(result);

  });
  

});
app.listen(3000,()=>{
  console.log('Server running on port 3000');

  });