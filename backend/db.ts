import { createPool } from "mysql2/promise";

const pool = createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

pool.query(`
     CREATE TABLE IF NOT EXISTS user(
     id int primary key auto_increment,
     email varchar(255) not null,
     password varchar(255) not null
     )
    `)

export default pool


