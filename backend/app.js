const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const connectDB = require("./config/db");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();

// ===== Middleware =====
app.use(cors({
  origin: "http://localhost:5173", // Replace with your frontend's URL
  credentials: true, // Allow cookies
}));

app.use(express.json());
app.use(cookieParser());

// ===== Routes (API ONLY) =====
app.get("/", (req, res) => {
  res.json({ message: "Backend API is running" });
});

app.use("/auth", authRoutes);
app.use("/products", productRoutes);

// ===== Test route =====
app.get("/health", (req, res) => {
  res.json({ status: "Backend running" });
});

// ===== Database =====
connectDB();

// ===== Server =====
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;