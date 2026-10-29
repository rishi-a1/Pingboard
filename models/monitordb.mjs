import mongoose from 'mongoose';

// A Monitor is one URL that a user wants checked on a schedule
const MonitorSchema = new mongoose.Schema({
  // id of the owning user (Better Auth's user id, stored as a string)
  user: { type: String, required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 60 },
  url: { type: String, required: true, trim: true },
  // how often the scheduler pings the URL (minimum 30 seconds)
  intervalSeconds: { type: Number, default: 60, min: 30 },
  // responses slower than this mark the monitor as "degraded"
  latencyThresholdMs: { type: Number, default: 800, min: 50 },
  // false = paused, scheduler skips it
  isActive: { type: Boolean, default: true },
  // current status, updated after each Check
  status: { type: String, enum: ['pending', 'up', 'down', 'degraded'], default: 'pending' },
  lastCheckedAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Monitor', MonitorSchema);
