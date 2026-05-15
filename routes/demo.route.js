const express = require("express");

const router = express.Router();

const User = require("../models/user.model");
const Task = require("../models/task.model");


// CREATE USER + TASK
router.get("/create", async (req, res) => {
  try {
    const user = await User.create({
      name: "Emmanuel",
      email: "emmanuel@example.com",
    });

    const task = await Task.create({
      title: "Finish Lab Activity",
      description: "Complete Mongoose data modeling lab",
      userId: user._id,
    });

    res.json({
      message: "User and Task Created",
      user,
      task,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});


// FETCH TASKS WITH POPULATE
router.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().populate("userId");

    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;