import express from 'express';
import InvestorProposal from '../models/InvestorProposal.js';
import { protect } from '../middleware/authMiddleware.js';
import { logger } from '../utils/logger.js';

const router = express.Router();

// Investor posts proposal
router.post('/', protect, async (req, res) => {
  try {
    const { title, amount, message, targetCategories } = req.body;
    const proposal = await InvestorProposal.create({
      investor: req.user._id,
      title, amount, message, targetCategories
    });
    logger.info(`Investor proposal by ${req.user.email}: ${title}`);
    res.json(proposal);
  } catch (err) {
    logger.error('Investor post error', err);
    res.status(500).json({ message: err.message });
  }
});

// Get all proposals
router.get('/', async (req, res) => {
  try {
    const proposals = await InvestorProposal.find().populate('investor','name email');
    res.json(proposals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
