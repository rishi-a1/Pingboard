import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import { MongoClient } from 'mongodb';

import path from 'path';
import {fromNodeHeaders, toNodeHandler} from "better-auth/node";
import {fileURLToPath} from 'url';
import {betterAuth} from "better-auth"

import './models/monitordb.mjs';
import './models/checkdb.mjs';


dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// betterAuth stores users, sessions and accounts in its own collections
const client = new MongoClient(process.env.MONGODB_URI ?? 'mongodb://localhost:27017/pingboard');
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



app.use(express.json());
app.use(express.urlencoded({ extended: false }));


app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));


// need to configure betterAuth fully
// need to make auth routes (register, login, logout)
// need to make monitor routes (create, edit, pause, delete, list) using requireAuth
// need to make scheduler that pings active monitors and stores Check documents
// need to serve the built React app from /dist

const PORT = process.env.PORT ?? 3000;
await mongoose.connect(process.env.MONGODB_URI);
app.listen(PORT);

app.get('/health', (req, res) => {
  res.send('ok')
})
