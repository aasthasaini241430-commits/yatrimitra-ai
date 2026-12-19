const express = require('express');
const router = express.Router();

const railwayKnowledge = require('../knowledge/railwayKnowledge');

// Chatbot message route
router.post('/', (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a message.'
      });
    }

    const userMessage = message.toLowerCase();

    let bestMatch = null;
    let highestScore = 0;

    railwayKnowledge.forEach((item) => {
      let score = 0;

      item.keywords.forEach((keyword) => {
        if (userMessage.includes(keyword.toLowerCase())) {
          score += keyword.length;
        }
      });

      if (score > highestScore) {
        highestScore = score;
        bestMatch = item;
      }
    });

    const reply = bestMatch
      ? bestMatch.answer
      : 'I can help you with railway complaints, complaint registration, complaint tracking and passenger assistance. Please ask me a railway-related question.';

    res.json({
      success: true,
      reply
    });

  } catch (error) {
    console.error('CHATBOT ERROR:', error);

    res.status(500).json({
      success: false,
      message: 'Chatbot is currently unavailable.'
    });
  }
});

module.exports = router;