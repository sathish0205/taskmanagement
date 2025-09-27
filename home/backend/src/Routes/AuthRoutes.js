const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

/**
 * POST /api/auth/register
 */
router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
console.log(username, email, password);

  try {
    const hashed = await bcrypt.hash(password, 10);
    await req.db.query(
      "INSERT INTO users (username, email, password) VALUES (?,?,?)",
      [username, email, hashed]
    );
    res.status(201).json({ message: "User registered" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Registration failed" });
  }
});

/**
 * POST /api/auth/login
 */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  console.log("Login attempt:", email, password);

  try {
    const [rows] = await req.db.query("SELECT * FROM users WHERE email=?", [email]);
    console.log("DB result:", rows);

    const user = rows[0];
    if (!user) {
      console.log("No user found");
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password);
    console.log("Password match:", match);
    if (!match) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "1h" });
    res.json({ token, username: user.username });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
});


module.exports = router;
