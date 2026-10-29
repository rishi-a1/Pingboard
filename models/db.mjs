import mongoose from 'mongoose';

const CheckSchema = new mongoose.Schema({
  monitor: { type: mongoose.Schema.Types.ObjectId, ref: 'Monitor', required: true, index: true },
  checkedAt: { type: Date, default: Date.now, index: true },
  statusCode: { type: Number },
  latencyMs: { type: Number },
  isUp: { type: Boolean, required: true },
  error: { type: String, default: null },
});

export default mongoose.model('Check', CheckSchema);
