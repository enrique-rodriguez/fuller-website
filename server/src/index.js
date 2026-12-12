import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import { connectDb } from './db.js';
import { seedContent } from './seed.js';
import contentRoutes from './routes/content.js';
import contactRoutes from './routes/contact.js';
import photoRoutes from './routes/photos.js';

const PORT = Number(process.env.PORT) || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/fuller_center';
const CORS_ORIGIN = process.env.CORS_ORIGIN; // only needed when the client runs on another origin

const app = express();
app.set('trust proxy', 1); // behind the nginx reverse proxy in the client container
app.use(helmet());
if (CORS_ORIGIN) app.use(cors({ origin: CORS_ORIGIN.split(',') }));
app.use(express.json({ limit: '20kb' }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

app.get('/api/health', (_req, res) => {
  const dbUp = mongoose.connection.readyState === 1;
  res.status(dbUp ? 200 : 503).json({ status: dbUp ? 'ok' : 'degraded', db: dbUp });
});

app.use('/api/content', contentRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/photos', photoRoutes);

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.expose ? err.message : 'Something went wrong' });
});

async function start() {
  await connectDb(MONGO_URI);
  await seedContent();
  app.listen(PORT, () => console.log(`API listening on port ${PORT}`));
}

start().catch((err) => {
  console.error('Failed to start API', err);
  process.exit(1);
});
