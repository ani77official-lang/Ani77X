import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import libraryRoutes from './routes/library.js';
import animeRoutes from './routes/anime.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? false : ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());

// --- Load Library.json ---
let library = {};
try {
  const raw = fs.readFileSync(path.join(__dirname, 'Library.json'), 'utf-8');
  library = JSON.parse(raw);
} catch (err) {
  console.error('Failed to load Library.json:', err.message);
}

// --- Make library available to routes ---
app.use((req, res, next) => {
  req.library = library;
  next();
});

// --- Routes ---
app.use('/api/library', libraryRoutes);
app.use('/api/anime', animeRoutes);

// --- Health check ---
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// --- Serve static frontend in production ---
if (process.env.NODE_ENV === 'production') {
  const clientDist = path.join(__dirname, '../client/dist');
  if (fs.existsSync(clientDist)) {
    app.use(express.static(clientDist));
    app.get('*', (req, res) => {
      res.sendFile(path.join(clientDist, 'index.html'));
    });
  }
}

// --- Error handling middleware ---
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    code: err.code || 'SERVER_ERROR'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Ani77 server running on port ${PORT}`);
});

export default app;
