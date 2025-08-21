const express = require('express');
const app = express();
const { poolPromise } = require('./DB');

// fetch all user
app.get('/', async (req, res) => {
    try {
        const pool = await poolPromise;
        const resultGive = await pool.request().query("SELECT * FROM dbo.Franchise_Master");
        return res.status(200).json({ msg: resultGive.recordset });
    } catch (error) {
        console.error("Error from GET API", error);
        res.status(500).send("Internal Server Error");
    }
});

// get  only hello word react
app.get('/hello', async (req, res) => {
    try {
        return res.status(200).json({ msg: "Hello gyanvi digital gkp" });
    } catch (error) {
        console.error("Error from GET API", error);
        res.status(500).send("Internal Server Error");
    }
});

const port = 5000;

// Wait for DB connection before starting server
poolPromise.then(pool => {
    if (pool.connected) {
        app.listen(port, () => {
            console.log(`✅ DB Connected! App is listening on port ${port}`);
        });
    } else {
        console.error("❌ DB connection failed!");
    }
}).catch(err => {
    console.error("❌ Error connecting to DB:", err);
});
