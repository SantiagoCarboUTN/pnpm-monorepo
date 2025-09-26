import mysql from 'mysql2/promise'

 export const pool = mysql.createPool({
  host:  'localhost',
  user:'root',
  password:  'Ogaitnas2005',
  database:   'agencia_personal',
  connectionLimit: 10 ,
  port: 3307
})


