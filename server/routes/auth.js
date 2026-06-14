const express = require('express');
const router = express.Router();
const { signup, login, logout, googleCallback, getMe } = require('../controllers/authController');
const passport = require('passport');
const jwt = require('jsonwebtoken');

// JWT middleware for /me
function requireJWT(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const decoded = jwt.verify(auth.slice(7), process.env.JWT_SECRET || 'incant_dev_secret');
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', requireJWT, getMe);

// Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/auth?error=oauth_failed' }),
  googleCallback
);

module.exports = router;

