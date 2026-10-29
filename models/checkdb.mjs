import mongoose from 'mongoose';

// a check is a ping from a monitor
// they pile up per Monitor, so they are added here
const CheckSchema = new mongoose.Schema({
  // which Monitor this result belongs to
  monitor: { type: mongoose.Schema.Types.ObjectId, ref: 'Monitor', required: true, index: true },
  checkedAt: { type: Date, default: Date.now, index: true },
  // HTTP status code returned (missing if the request never got a response)
  statusCode: { type: Number },
  // response time in milliseconds
  latencyMs: { type: Number },
  // false if the request failed, timed out or returned an error status
  isUp: { type: Boolean, required: true },
  // error message if the request failed, otherwise null
  error: { type: String, default: null },
});

export default mongoose.model('Check', CheckSchema);
