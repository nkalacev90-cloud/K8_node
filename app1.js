const mysql = require("mysql2")

const pool = mysql.createPool({
    connectionLimit: 5,
    host: "127.0.0.1",
    user: "root",
    database: "usersdb2",
    password: "wfsdmnbvcxZ353%SCZSCAX"  
}).promise()

pool.query("SELECT * FROM products")
    .then(result =>{
        console.log(result)
    })
    .catch(err =>{
        console.log(err)
    })

pool.end()