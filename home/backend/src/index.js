require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");


const taskRoutes = require("./Routes/TaskRoutes");
const authRoutes = require("./Routes/AuthRoutes");


const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
});

// Make db accessible in req
app.use((req, res, next) => {
  req.db = db;
  next();
});

// Routes
app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);


// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
