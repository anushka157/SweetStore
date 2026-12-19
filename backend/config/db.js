// require("dotenv").config();
// const mysql = require("mysql2");

// const connection = mysql.createPool({
//     ...(process.env.DB_SOCKET_PATH
//         ? { socketPath: process.env.DB_SOCKET_PATH }
//         : {}),
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME,
//     waitForConnections: true,
//     connectionLimit: 10
// });

// module.exports = connection;

require("dotenv").config();
const mysql = require("mysql2");
console.log("🔥 SWEETSTORE DB FILE LOADED");
const connection = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 4000),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {},
    waitForConnections: true,
    connectionLimit: 10
});

connection.query(
    `SELECT
        COUNT(*) AS total_users,
        COALESCE(SUM(email = ?), 0) AS seller_account_found,
        COALESCE(SUM(email = ?), 0) AS customer_account_found
     FROM user`,
    ["bakeon5@gmail.com", "test5@gmail.com"],
    (err, results) => {
        if (err) {
            console.error("ACCOUNT CHECK ERROR:", err.message);
        } else {
            console.log("RENDER ACCOUNT CHECK:", results);
        }
    }
);

module.exports = connection;