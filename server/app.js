require('dotenv').config();

// ── Validate required environment variables ──────────────────────────────────
const REQUIRED_ENV = ['GEMINI_API_KEY', 'JWT_SECRET'];
const missing = REQUIRED_ENV.filter(k => !process.env[k]);
if (missing.length > 0) {
  console.error(`\n❌ Missing required environment variables: ${missing.join(', ')}`);
  console.error('   Copy server/.env.example → server/.env and fill in the values.\n');
  process.exit(1);
}

if (!process.env.MONGODB_URI) {
  console.warn('⚠️  MONGODB_URI not set — connecting to local MongoDB at mongodb://localhost:27017/incant');
}

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const passport = require('./config/passport');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Security middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(morgan('dev'));

// CORS
app.use(cors({
  origin: [
    process.env.CLIENT_URL || 'http://localhost:5173',
    'http://localhost:5173',
    'http://localhost:3000',
  ],
  credentials: true,
}));

// Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Passport (for Google OAuth session)
app.use(passport.initialize());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { message: 'Too many requests, please try again later.' }
});
const challengeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { message: 'Too many spell evaluations. Please slow down.' }
});

app.use('/api', limiter);
app.use('/api/challenge/evaluate', challengeLimiter);

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/challenge', require('./routes/challenge'));
app.use('/api/user', require('./routes/user'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'INCANT API',
    time: new Date().toISOString(),
    gemini: !!process.env.GEMINI_API_KEY,
    foundryIQ: !!process.env.FOUNDRY_IQ_API_KEY,
    mongodb: process.env.MONGODB_URI ? 'configured' : 'local',
  });
});

// 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🪄 INCANT server running on port ${PORT}`);
  console.log(`   Gemini API: ${process.env.GEMINI_API_KEY ? '✅ configured' : '⚠️  not configured (demo fallback active)'}`);
  console.log(`   Foundry IQ: ${process.env.FOUNDRY_IQ_API_KEY ? '✅ configured' : '⚠️  not configured (hints use fallback)'}`);
  console.log(`   MongoDB:    ${process.env.MONGODB_URI ? '✅ atlas' : '⚠️  local'}`);
});
