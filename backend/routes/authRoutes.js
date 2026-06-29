const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Login route
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username, password }); // plain text match
    if (!user) return res.status(400).json({ error: "Invalid credentials" });
    res.json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Register route (to create a user)
router.post("/register", async (req, res) => {
  try {
    const user = new User(req.body); // {username, password}
    await user.save();
    res.status(201).json({ message: "User created", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
