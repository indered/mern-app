import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './db.js';
import { setupQueues } from './queue.js';
import { setupRoutes } from './routes/index.js';
import { startWorkers } from './workers/index.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Initialize
async function start() {
  try {
    // Connect to MongoDB
    await connectDB();
    console.log('✓ Database connected');

    // Setup queues
    await setupQueues();
    console.log('✓ Queues initialized');

    // Start workers
    startWorkers();
    console.log('✓ Workers started');

    // Setup routes
    setupRoutes(app);
    console.log('✓ Routes configured');

    // Start server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

start();
