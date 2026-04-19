import mongoose from 'mongoose';

const wishSchema = new mongoose.Schema({
  user: { type: String, required: true },
  userAvatar: { type: String, default: 'default-avatar.png' },
  text: { type: String, required: true },
  category: { type: String, required: true },
  targetDate: { type: Date, required: true },
  progress: { type: Number, default: 0 },
  supports: [{ type: String }],
  comments: [{
    user: String,
    text: String,
    timestamp: { type: Date, default: Date.now },
    likes: [{ type: String }],
    replies: [{
      user: String,
      text: String,
      timestamp: { type: Date, default: Date.now }
    }]
  }],
}, { timestamps: true });

export default mongoose.model('Wish', wishSchema);
