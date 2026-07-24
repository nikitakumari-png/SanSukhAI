// models/chatHistory.js
const mongoose = require('mongoose');

const chatHistorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // किस user ने chat किया
  message: { type: String, required: true },                     // user का message
  reply: { type: String, required: true },                       // chatbot का जवाब
  timestamp: { type: Date, default: Date.now }                   // समय
});

module.exports = mongoose.model('ChatHistory', chatHistorySchema);
