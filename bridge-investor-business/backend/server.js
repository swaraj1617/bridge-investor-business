import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js';
import businessRoutes from './routes/businessRoutes.js';
import investorRoutes from './routes/investorRoutes.js';
import { logger, requestLogger } from './utils/logger.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger); // custom winston request logger
app.use(morgan('dev'));

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/bridge_db';
mongoose.connect(mongoUri)
  .then(() => logger.info('MongoDB connected'))
  .catch(err => logger.error('MongoDB connection error', err));

app.use('/api/auth', authRoutes);
app.use('/api/business', businessRoutes);
app.use('/api/investor', investorRoutes);

app.get('/', (req, res) => res.json({ message: 'Bridge API running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => logger.info(`Server running on port ${PORT}`));
