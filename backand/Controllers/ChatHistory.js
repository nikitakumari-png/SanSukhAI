// controllers/chatHistoryController.js
const ChatHistory = require('../models/chatHistory');

// Get all chat history for a user
exports.getHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    const history = await ChatHistory.find({ userId }).sort({ timestamp: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch chat history" });
  }
};

// Delete chat history for a user
exports.clearHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    await ChatHistory.deleteMany({ userId });
    res.json({ success: true, msg: "Chat history cleared" });
  } catch (error) {
    res.status(500).json({ error: "Failed to clear chat history" });
  }
};
