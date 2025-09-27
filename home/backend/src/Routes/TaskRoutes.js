const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// Create a task
router.post("/", auth, async (req, res) => {
  const { title, status } = req.body;
  if (!title) return res.status(400).json({ error: "Title required" });

  try {
    await req.db.query(
      "INSERT INTO tasks (title, status, user_id) VALUES (?,?,?)",
      [title, status || "Pending", req.user.id]
    );
    res.status(201).json({ message: "Task created" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
});

// Get logged-in user's tasks
router.get("/", auth, async (req, res) => {
  try {
    const [rows] = await req.db.query(
      "SELECT * FROM tasks WHERE user_id = ?",
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
});

// Update task
router.put("/:id", auth, async (req, res) => {
  const { status } = req.body;
  try {
    await req.db.query(
      "UPDATE tasks SET status=? WHERE id=? AND user_id=?",
      [status, req.params.id, req.user.id]
    );
    res.json({ message: "Task updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
});

// Delete task
router.delete("/:id", auth, async (req, res) => {
  try {
    await req.db.query(
      "DELETE FROM tasks WHERE id=? AND user_id=?",
      [req.params.id, req.user.id]
    );
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
});

module.exports = router;
