import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import {MongoClient} from 'mongodb';
import {mongodbAdapter} from "better-auth/adapters/mongodb";
import path from 'path';
import {fromNodeHeaders, toNodeHandler} from "better-auth/node";
import {fileURLToPath} from 'url';
import {betterAuth} from "better-auth"
import {startScheduler} from './scheduler.mjs';
import Monitor from './models/monitordb.mjs';
import {checkURL} from './checkURL.mjs';
import Check from './models/checkdb.mjs';


const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// betterAuth stores users, sessions and accounts in its own collections
const client = new MongoClient(process.env.DSN ?? 'mongodb://localhost:27017/pingboard');
export const auth = betterAuth({
  database: mongodbAdapter(client.db()),
  emailAndPassword: { enabled: true },
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins: ["http://localhost:5173", 
  "https://final-project-r1shihub.onrender.com"]
});

async function requireAuth(req, res, next) {
    const session = await auth.api.getSession({
        headers: fromNodeHeaders(req.headers)
    });

    if (!session) {
        return res.status(401).json({
            error: "Unauthorized"
        });
    }

    req.user = session.user;
    next();
}

app.all('/api/auth/*wildcard', toNodeHandler(auth)); // mounting betterAuth handler
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
const distDir = path.join(__dirname, 'frontend', 'dist');
app.use(express.static(distDir));


// monitor API consumed by the React frontend
app.get('/api/monitors', requireAuth, async (req, res) => {
  const monitors = await Monitor.find({ user: req.user.id }).sort({ createdAt: -1 }).lean();
  res.json(monitors);
});

app.post('/api/monitors', requireAuth, async (req, res) => {
  try {
    const urlError = checkURL(req.body.url);
    if (urlError) {
      return res.status(400).json({ error: urlError });
    }
    const monitor = await Monitor.create({
      user: req.user.id,
      name: req.body.name,
      url: req.body.url,
    });
    res.status(201).json(monitor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/monitors/:id', requireAuth, async (req, res) => {
  try {
    await Monitor.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// finding the monitor and returning an error if it doesn't exist in the database
app.get('/api/monitors/:id', requireAuth, async (req, res) => {
  try {
    const monitor = await Monitor.findOne({ _id: req.params.id, user: req.user.id }).lean();
    if (!monitor) return res.status(404).json({ error: 'Not found' });
    res.json(monitor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// change how often a monitor is checked
app.post('/api/monitors/:id', requireAuth, async (req, res) => {
  try {
    const intervalSeconds = Number(req.body.intervalSeconds);
    if (!Number.isInteger(intervalSeconds) || intervalSeconds < 75 || intervalSeconds > 86400) {
      return res.status(400).json({ error: 'Interval must be a whole number between 75 and 86400 seconds' });
    }

    const monitor = await Monitor.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },  // ownership check
      { intervalSeconds: intervalSeconds },
      { new: true }                                // return the updated monitor
    );
    if (!monitor) return res.status(404).json({ error: 'Not found' });
    res.json(monitor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// checks for one monitor starting with the oldest
app.get('/api/monitors/:id/checks', requireAuth, async (req, res) => {
  try {
    const monitor = await Monitor.findOne({ _id: req.params.id, user: req.user.id }).select('_id').lean();
    if (!monitor) return res.status(404).json({ error: 'Not found' });

    const hours = Number(req.query.hours) || 24;
    const since = new Date(Date.now() - hours * 60 * 60 * 1000);

    const checks = await Check.find({ monitor: monitor._id, checkedAt: { $gte: since } })
      .sort({ checkedAt: 1 })
      .lean();
    res.json(checks);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// set a monitor to paused or active
app.post('/api/monitors/:id/active', requireAuth, async (req, res) => {
  try {
    if (typeof req.body.isActive !== 'boolean') {
      return res.status(400).json({ error: 'isActive must be true or false' });
    }

    const monitor = await Monitor.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },  // ownership check
      { isActive: req.body.isActive },
      { new: true }
    );
    if (!monitor) return res.status(404).json({ error: 'Not found' });

    res.json(monitor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/health', (req, res) => {
  res.send('ok')
})

app.get('/{*wildcard}', (req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

const PORT = process.env.PORT ?? 3000;
await mongoose.connect(process.env.DSN);
startScheduler();
app.listen(PORT);