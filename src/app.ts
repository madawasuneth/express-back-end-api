import express from 'express';
import cors from 'cors';
import cookieParser from "cookie-parser";
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes';
import authRoutes from './routes/authRoutes';
import projectRoutes from './routes/projectRoutes';
import taskRoutes from "./routes/taskRoutes";
import { setupSwagger } from './config/swagger';
import { errorHandler, requestLogger } from './middlewares/errorHandler';
import { apiLimiter, authLimiter } from './middlewares/rateLimiter';
import { requireAuth } from './middlewares/auth';

dotenv.config();

const app = express();
const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:3000';
app.use(cors({ origin: corsOrigin, credentials: true }));
app.use(cookieParser());
app.use(express.json());

// Global API rate limiter
app.use(apiLimiter);

// Request logging middleware
app.use(requestLogger);

// Setup Swagger API docs (versioned)
setupSwagger(app);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mydb', {
  // useNewUrlParser: true, useUnifiedTopology: true // not needed in mongoose 6+
})
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Auth routes (API v1) with stricter rate limiting
app.use('/api/v1/auth', authLimiter, authRoutes);
// User CRUD routes (API v1)
app.use("/api/v1/users", requireAuth, userRoutes);
// Project CRUD routes (API v1)
app.use("/api/v1/projects", requireAuth, projectRoutes);
// Task CRUD routes (API v1)
app.use("/api/v1/tasks", requireAuth, taskRoutes);

// Error handling middleware (must be last)
app.use(errorHandler);

export default app;
