const express = require("express");
const router = express.Router();

// Chatbot API
router.post("/", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  // Dummy AI response (later connect to real AI model)
  const reply = `AI Response: You said "${message}"`;

  res.json({ reply });
});

module.exports = router;
