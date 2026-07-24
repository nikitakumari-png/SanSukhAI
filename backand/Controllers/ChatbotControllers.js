// controllers/chatbotController.js
const ChatHistory = require('../models/chatHistory');
const axios = require('axios');

exports.getResponse = async (req, res) => {
  try {
    const { message, userId } = req.body;

    // GPT API call (dummy example)
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: message }]
    }, {
      headers: { Authorization: `Bearer YOUR_API_KEY` }
    });

    const botReply = response.data.choices[0].message.content;

    // Save chat history
    const chat = new ChatHistory({ userId, message, reply: botReply });
    await chat.save();

    res.json({ reply: botReply });
  } catch (error) {
    res.status(500).json({ error: "Chatbot error" });
  }
};
