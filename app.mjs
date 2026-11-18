import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import {MongoClient} from 'mongodb';
import {mongodbAdapter} from "better-auth/adapters/mongodb";
import path from 'path';
import {fromNodeHeaders, toNodeHandler} from "better-auth/node";
import {fileURLToPath} from 'url';
import {betterAuth} from "better-auth"

import Monitor from './models/monitordb.mjs';
import './models/checkdb.mjs';


const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// betterAuth stores users, sessions and accounts in its own collections
const client = new MongoClient(process.env.DSN ?? 'mongodb://localhost:27017/pingboard');
export const auth = betterAuth({
  database: mongodbAdapter(client.db()),
  emailAndPassword: { enabled: true },
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.all('/api/auth/*wildcard', toNodeHandler(auth)); // mounting betterAuth handler


// custom middleware function that is used for authorization - will not be used globally because user needs to authenticate first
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


// need to configure betterAuth fully
// need to make auth routes (register, login, logout)
// need to make monitor routes (create, edit, pause, delete, list) using requireAuth
// need to make scheduler that pings active monitors and stores Check documents
// need to serve the built React app from /dist

// monitor API consumed by the React frontend (no auth yet, so everything is under a shared demo user)
app.get('/api/monitors', async (req, res) => {
  const monitors = await Monitor.find({ user: 'demo' }).sort({ createdAt: -1 }).lean();
  res.json(monitors);
});

app.post('/api/monitors', async (req, res) => {
  try {
    const monitor = await Monitor.create({
      user: 'demo',
      name: req.body.name,
      url: req.body.url,
    });
    res.status(201).json(monitor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/monitors/:id', async (req, res) => {
  try {
    await Monitor.findOneAndDelete({ _id: req.params.id, user: 'demo' });
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/health', (req, res) => {
  res.send('ok')
})


// serve the built React app; any non-API route falls through to index.html so React Router handles it
const distDir = path.join(__dirname, 'frontend', 'dist');
app.use(express.static(distDir));
app.get('/*wildcard', (req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

const PORT = process.env.PORT ?? 3000;
await mongoose.connect(process.env.DSN);
app.listen(PORT);