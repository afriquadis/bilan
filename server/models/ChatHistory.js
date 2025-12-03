const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema(
  {
    sender: { type: String, enum: ['patient', 'doctor'], required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
  },
  { _id: false }
);

const ChatHistorySchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    channel: { type: String, required: true, index: true },
    messages: { type: [MessageSchema], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ChatHistory', ChatHistorySchema);


