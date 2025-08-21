// db.js
const sql = require('mssql');

// Database configuration
const config = {
    user: '2ffdlis2s22suuub',         // SQL Server username
    password: 'ridTfI&Yt1ug9v33q',    // SQL Server password
    server: '45.249.108.93',          // Server IP
    port: 9950,                       // ✅ Custom port number (important)
    database: 'blis2s22stb23om_db',   // Database name
    options: {
        encrypt: false,               // Azure use kar rahe ho to true
        trustServerCertificate: true  // local/test ke liye true
    }
};

// Create connection pool
const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log('✅ Connected to MSSQL on port 9950');
        return pool;
    })
    .catch(err => {
        console.error('❌ Database Connection Failed! Error: ', err);
        process.exit(1);
    });

module.exports = { sql, poolPromise };
