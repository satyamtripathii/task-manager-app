const express = require("express");
const router = express.Router();

// In-memory storage
let tasks = [];

// ✅ GET all tasks
router.get("/", (req, res) => {
  res.json(tasks);
});

// ✅ POST create task
router.post("/", (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required"
    });
  }

  const newTask = {
    id: Date.now(),
    title,
    completed: false,
    createdAt: new Date()
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    data: newTask
  });
});

// ✅ PATCH toggle complete
router.patch("/:id", (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  task.completed = !task.completed;

  res.json({
    success: true,
    data: task
  });
});

// ✅ DELETE task
router.delete("/:id", (req, res) => {
  const index = tasks.findIndex(t => t.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  tasks.splice(index, 1);

  res.json({
    success: true,
    message: "Task deleted"
  });
});

module.exports = router;