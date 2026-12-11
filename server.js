// Importing necessary modules
require("dotenv").config();
const express = require("express");
const cors = require("cors");

// Lim Ryan James
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "SIA <3 Lim Ryan James Middleware Operational",
        timestamp: new Date().toISOString(),
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`<Lim Ryan James>'s Server running in Port ${PORT}`);
});