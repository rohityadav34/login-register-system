const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const route = require("./router/userrouter");

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/project21")
    .then(() => console.log("Database connected successfully"))
    .catch((error) => console.error("Database connection error:", error));

// Middleware
app.use(express.json());
app.use(cors({
    origin: true, // Allow frontend to communicate with backend
    credentials: true // Enable cookie transmission
}));
app.use(cookieParser());

// Routes
app.use("/auth/v1", route);

app.get("/", (req, res) => {
    res.send("helloo rohit");
});

app.listen(PORT, () => {
        console.log(`server is running on port:${PORT}`);
    });


