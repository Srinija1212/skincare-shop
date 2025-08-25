require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const connectDB = require("./config/db");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// connect database
connectDB();

// sample route
app.get("/", (req, res) => {
  res.json({ message: "Skincare Shop API is running 🚀" });
});

// error handler fallback
app.use((err, req, res, next) => {
  console.error("💥 Error:", err.message);
  res.status(500).json({ error: err.message });
});

// server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
