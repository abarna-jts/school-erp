import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import './cron/cron.js';
import cookieParser from 'cookie-parser';
import adminRoutes from './routes/adminRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import authRoute from './routes/authRoute.js';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
// ✅ Proper CORS configuration
// List of allowed origins (adjust for production)
const allowedOrigins = [
  'http://localhost:5173', // Default Vite/React
  'http://127.0.0.1:5173',
  'https://st-claret.jorim.net'
];

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  exposedHeaders: [
    'Content-Length',
    'Content-Range',
    'X-Requested-With',
    'Authorization',
    'Access-Token',
    'Refresh-Token',
    'Set-Cookie'
  ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Requested-With',
    'Access-Token',
    'Refresh-Token'
  ],
  maxAge: 86400 // 24 hours
};

app.use(cors(corsOptions));

// Trust proxy if behind NGINX or a load balancer
 app.set('trust proxy', 1);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/auth', authRoute);

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);

  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({
      success: false,
      error: 'CORS policy denied this request'
    });
  }

  res.status(500).json({
    success: false,
    error: process.env.NODE_ENV === 'development'
      ? err.message
      : 'Internal server error'
  });
});

// Server start
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(`Listening on http://${HOST}:${PORT}`);
});