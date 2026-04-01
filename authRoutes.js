const express = require("express");
const router = express.Router();

// Dummy login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "admin") {
    return res.json({
      token: "dummy-token",
      username: "admin"
    });
  }

  res.status(401).json({ error: "Invalid credentials" });
});

module.exports = router;