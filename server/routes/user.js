const express = require('express');
const router = express.Router();
const { getProfile, completeOnboarding, getProgress } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/profile', authMiddleware, getProfile);
router.put('/onboarding', authMiddleware, completeOnboarding);
router.get('/progress', authMiddleware, getProgress);

module.exports = router;
