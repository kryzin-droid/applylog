require("dotenv").config();
const pool = require("./config/database");
const express = require("express");
const app = express();

const PORT = 3000;

const internshipRoutes = require("./routes/internshipRoutes");

app.use(express.json());

app.use("/api/internships", internshipRoutes);

app.get("/", (req, res) => {
    res.send("APPLYLOG backend is running!");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
// Test PostgreSQL connection
pool.query("SELECT NOW()")
    .then(result => {
        console.log("PostgreSQL connected successfully!");
        console.log("Database time:", result.rows[0].now);
    })
    .catch(error => {
        console.error("Database connection failed:", error.message);
    });