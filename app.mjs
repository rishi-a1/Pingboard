import 'dotenv/config';
import express from 'express';
import session from 'express-session';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import path from 'path';
import { fileURLToPath } from 'url';

import './models/monitordb.mjs';
import './models/checkdb.mjs';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// betterAuth stores users, sessions and accounts in its own collections
const client = new MongoClient(process.env.MONGODB_URI ?? 'mongodb://localhost:27017/pingboard');
export const auth = betterAuth({
  database: mongodbAdapter(client.db()),
  emailAndPassword: { enabled: true },
});


app.all('/api/auth/*', toNodeHandler(auth)); // mounting betterAuth handler

app.use(express.json());
app.use(express.urlencoded({ extended: false }));


app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET ?? '',
  resave: false,
  saveUninitialized: false,
}));

app.use(passport.initialize());
app.use(passport.session());

// need to configure betterAuth fully
// need to make auth routes (register, login, logout)
// need to make monitor routes (create, edit, pause, delete, list) using requireAuth
// need to make scheduler that pings active monitors and stores Check documents
// need to serve the built React app from /dist

const PORT = process.env.PORT ?? 3000;
// await mongoose.connect(process.env.MONGODB_URI);
// app.listen(PORT);

