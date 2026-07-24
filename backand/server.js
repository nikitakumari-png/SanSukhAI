const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/sansukhAI", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected successfully"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Routes
const chatbotRoutes = require("./routes/chatbot");
const contactRoutes = require("./routes/contact");
const pricingRoutes = require("./routes/pricing");
const chatHistoryRoutes = require("./routes/chatHistory"); // नया जोड़ा गया

app.use("/api/chatbot", chatbotRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/pricing", pricingRoutes);
app.use("/api/chatHistory", chatHistoryRoutes); // नया जोड़ा गया

// Default Route
app.get("/", (req, res) => {
  res.send("Welcome to SanSukh AI Backend!");
});

// Server Start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 SanSukh AI backend running on port ${PORT}`);
});
