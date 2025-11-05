import mongoose from 'mongoose';
import { logger } from '../utils/logger.js';

export const connectDB = async (uri) => {
  try {
    await mongoose.connect(uri);
    logger.info('Connected to MongoDB');
  } catch (err) {
    logger.error('MongoDB connection failed', err);
    throw err;
  }
};
