import express from 'express';
import BusinessIdea from '../models/BusinessIdea.js';
import { protect } from '../middleware/authMiddleware.js';
import { logger } from '../utils/logger.js';

const router = express.Router();

// Post a new business idea (only BusinessPerson role ideally)
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, category, fundingNeeded, contact } = req.body;
    const idea = await BusinessIdea.create({
      title, description, category, fundingNeeded, contact,
      author: req.user._id
    });
    logger.info(`Business idea posted by ${req.user.email}: ${title}`);
    res.json(idea);
  } catch (err) {
    logger.error('Post idea error', err);
    res.status(500).json({ message: err.message });
  }
});

// Get all ideas (public)
router.get('/', async (req, res) => {
  try {
    const ideas = await BusinessIdea.find().populate('author','name email role');
    res.json(ideas);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get ideas by category
router.get('/category/:cat', async (req, res) => {
  try {
    const ideas = await BusinessIdea.find({ category: req.params.cat }).populate('author','name email role');
    res.json(ideas);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
