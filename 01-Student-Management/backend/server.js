const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

const app = express();
const PORT = 5000;
app.use(cors());

// Middleware
app.use(express.json());

// Import student routes
const studentRoutes = require("./routes/studentRoutes");

// Home route
app.get("/", (req, res) => {
    res.send("Student Management System API is running");
});

// Mount student routes
app.use("/api/students", studentRoutes);

// Connect to MongoDB and start the server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
};

startServer();
