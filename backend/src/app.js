
const express = require("express");
const cors = require("cors");
const itemRoutes = require("./routes/items");

const app = express();

// Allow frontend requests
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

// Read JSON request bodies
app.use(express.json());

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Student Task Tracker API is running"
  });
});

// Task routes
app.use("/api/items", itemRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

// Handle unexpected errors
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    error: "Internal server error"
  });
});

module.exports = app;
