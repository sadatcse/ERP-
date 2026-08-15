import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import connectDB from './src/config/db.js';
import apiRouter from './src/routes/api.js';
import { seedDatabase } from './src/seed/seedData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

// Attach Socket.IO instance to app for routes access
app.set('io', io);

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, './')));

// Mount API routes
app.use('/api/v1', apiRouter);

// Fallback route for SPA Single Page Application
app.use((req, res, next) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ success: false, message: 'API route not found' });
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Socket.IO Connection Handler
io.on('connection', (socket) => {
  console.log(`🔌 Client connected to Realtime Socket.IO: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`❌ Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;

// Connect Database and Start Express + Socket.IO Server
connectDB().then(async () => {
  await seedDatabase();

  server.listen(PORT, () => {
    console.log(`
🚀 =========================================================
   TEXFLOW Garments ERP Server Running on Port ${PORT}
   REST API: http://localhost:${PORT}/api/v1
   Socket.IO: http://localhost:${PORT}
   MongoDB: Connected & Seeded
========================================================= 🚀
    `);
  });
}).catch((err) => {
  console.error('Failed to boot ERP server:', err);
});
