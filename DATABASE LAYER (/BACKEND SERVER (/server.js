import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRouter from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import prisma from './config/prisma.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use('/api', apiRouter);

app.get('/health', async (req, res) => {
  let dbStatus = 'UP';
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (err) {
    console.error('Health Check DB Error:', err.message);
    dbStatus = 'DOWN';
  }

  res.json({
    status: 'UP',
    database: dbStatus,
    timestamp: new Date().toISOString()
  });
});

app.use(errorHandler);

async function startServer() {
  try {
    console.log('Database: Checking connection...');
    await prisma.$connect();
    console.log('Database: Connection established successfully.');
  } catch (error) {
    console.warn('Database connection warning: Prisma client could not establish connection. Local JSON database fallback ready.');
  }

  app.listen(PORT, () => {
    console.log(`HK Shipping Debrief Server running on port ${PORT}`);
  });
}

startServer();
export default app;
