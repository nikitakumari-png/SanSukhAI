const express = require("express");
const router = express.Router();

// Pricing API
router.get("/", (req, res) => {
  const plans = [
    { name: "Logo Design", price: "₹10 per logo" },
    { name: "PPT Generator", price: "₹5 per presentation" },
    { name: "AI Chatbot", price: "₹10 per use" },
    { name: "Unlimited Plan", price: "₹99/month – Unlimited Logos & PPTs" }
  ];

  res.json(plans);
});

module.exports = router;
