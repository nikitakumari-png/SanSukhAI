const express = require("express");
const router = express.Router();

// Contact form API
router.post("/", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // Normally here you would save to DB or send email
  res.json({
    success: true,
    msg: "Your message has been received. We will contact you soon!"
  });
});

module.exports = router;
