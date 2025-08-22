import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();
const status = false;
const db = mysql.createPool({
  host: status ? process.env.DB_HOST: process.env.DB_HOST_LOCAL ,
  user: status ? process.env.DB_USER : process.env.DB_USER_LOCAL,
  password: status ? process.env.DB_PASS : process.env.DB_PASS_LOCAL,
  database: status ? process.env.DB_NAME : process.env.DB_NAME_LOCAL
});

db.getConnection((err, connection) => {
  if (err) {
    console.error('Error connecting to the database:', err);
    return;
  }
  console.log('Connected to the database as ID ' + connection.threadId);
  connection.release();
});

export default db;
