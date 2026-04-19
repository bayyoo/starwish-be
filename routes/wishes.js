import express from 'express';
import Wish from '../models/Wish.js';

const router = express.Router();

// Get all wishes
router.get('/', async (req, res) => {
  try {
    const wishes = await Wish.find().sort({ createdAt: -1 });
    res.json(wishes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new wish
router.post('/', async (req, res) => {
  const wish = new Wish({
    user: req.body.user,
    userAvatar: req.body.userAvatar,
    text: req.body.text,
    category: req.body.category,
    targetDate: req.body.targetDate
  });

  try {
    const newWish = await wish.save();
    res.status(201).json(newWish);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
