import mongoose from 'mongoose';

const MonitorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 60 },
  url: { type: String, required: true, trim: true },
  intervalSeconds: { type: Number, default: 60, min: 30 },
  latencyThresholdMs: { type: Number, default: 800, min: 50 },
  isActive: { type: Boolean, default: true },
  status: { type: String, enum: ['pending', 'up', 'down', 'degraded'], default: 'pending' },
  lastCheckedAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Monitor', MonitorSchema);
