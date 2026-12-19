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
  "SELECT DATABASE() AS db_name, @@hostname AS db_host",
  (err, results) => {
    if (err) {
      console.error("DATABASE CHECK FAILED:", err.message);
    } else {
      console.log("CONNECTED DATABASE:", results[0]);
    }
  }
);
// Temporary database connection check
connection.query(
    "SELECT DATABASE() AS db_name, @@hostname AS db_host",
    (err, results) => {
        if (err) {
            console.error("DATABASE CHECK FAILED:", err.message);
        } else {
            console.log("CONNECTED DATABASE:", results[0]);
        }
    }
);

module.exports = connection;