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

// need to do complete react integration before using react here
// app.get("*wildcard", (req, res) => {
//   res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
// });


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


app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));


// need to configure betterAuth fully
// need to make auth routes (register, login, logout)
// need to make monitor routes (create, edit, pause, delete, list) using requireAuth
// need to make scheduler that pings active monitors and stores Check documents
// need to serve the built React app from /dist

//form exists for now on the server side but need to move logic upon fully integrating react
//react & authentication logic exist as jsx but are yet to be fully introduced.

app.get('/', (req, res) => res.redirect('/monitors'));

app.get('/monitors', async (req, res) => {
  const monitors = await Monitor.find().lean();
  res.render('monitors', { monitors });
});

app.post('/monitors', async (req, res) => {
  await Monitor.create({
    user: 'demo',
    name: req.body.name,
    url: req.body.url,
  });
  res.redirect('/monitors');
});

app.post('/monitors/:id/delete', async (req, res) => {
  await Monitor.findByIdAndDelete(req.params.id);
  res.redirect('/monitors');
});

app.get('/health', (req, res) => {
  res.send('ok')
})


const PORT = process.env.PORT ?? 3000;
await mongoose.connect(process.env.DSN);
app.listen(PORT);

