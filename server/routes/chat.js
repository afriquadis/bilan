const router = require('express').Router();
const ChatHistory = require('../models/ChatHistory');

// Save a message to user channel
// POST /api/chat
// { userId: string, sender: 'patient'|'doctor', content: string }
router.post('/', async (req, res) => {
  try {
    const { userId, sender, content } = req.body || {};
    if (!userId || !sender || !content) return res.status(400).json({ error: 'Invalid payload' });
    const channel = `afriquadis:doctor-chat:${userId}`;
    const doc = await ChatHistory.findOneAndUpdate(
      { userId, channel },
      { $push: { messages: { sender, content, timestamp: new Date() } } },
      { new: true, upsert: true }
    );
    res.json({ ok: true, doc });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get chat history for a user
// GET /api/chat/:userId
router.get('/:userId', async (req, res) => {
  try {
    const userId = req.params.userId;
    const channel = `afriquadis:doctor-chat:${userId}`;
    const doc = await ChatHistory.findOne({ userId, channel });
    res.json({ ok: true, doc });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;


