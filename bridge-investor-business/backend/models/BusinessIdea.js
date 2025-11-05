import mongoose from 'mongoose';

const businessIdeaSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fundingNeeded: Number,
  contact: String
}, { timestamps: true });

export default mongoose.model('BusinessIdea', businessIdeaSchema);
