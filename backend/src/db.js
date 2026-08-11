const { Pool } = require("pg");

const pool = new Pool({
    host: "localhost",
    port: 5432,
    database: "rc_dairy",
    user: "postgres",
    password: "postgres"
});

pool.connect()
    .then(() => {
        console.log("PostgreSQL connected successfully");
    })
    .catch((error) => {
        console.error("PostgreSQL connection failed:", error);
    });

module.exports = pool;