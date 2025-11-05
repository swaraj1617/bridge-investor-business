import mongoose from 'mongoose';

const investorProposalSchema = new mongoose.Schema({
  investor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  amount: Number,
  message: String,
  targetCategories: [String]
}, { timestamps: true });

export default mongoose.model('InvestorProposal', investorProposalSchema);
