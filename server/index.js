require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

const chatRoutes = require('./routes/chat');
const sendOrdonnanceRoutes = require('./routes/sendOrdonnance');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/afriquadis';

mongoose
  .connect(MONGO_URI, { dbName: 'afriquadis' })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'afriquadis-express', ts: Date.now() });
});

app.use('/api/chat', chatRoutes);
app.use('/api/ordonnance', sendOrdonnanceRoutes);

// Example test seed
app.get('/api/seed/chat', async (req, res) => {
  try {
    const ChatHistory = require('./models/ChatHistory');
    const doc = await ChatHistory.create({
      userId: 'user_123',
      channel: 'afriquadis:doctor-chat:user_123',
      messages: [
        { sender: 'patient', content: 'Bonjour docteur', timestamp: new Date() },
        { sender: 'doctor', content: 'Bonjour, que puis-je faire pour vous ?', timestamp: new Date() }
      ]
    });
    res.json({ ok: true, doc });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Express server running on http://localhost:${PORT}`));


