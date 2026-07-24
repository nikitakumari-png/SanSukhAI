// routes/chatHistory.js
const express = require('express');
const router = express.Router();
const chatHistoryController = require('../controllers/chatHistoryController');

router.get('/:userId', chatHistoryController.getHistory);
router.delete('/:userId', chatHistoryController.clearHistory);

module.exports = router;
