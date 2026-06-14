const express = require('express');
const router = express.Router();
const { evaluateChallenge, getHint } = require('../controllers/challengeController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/evaluate', authMiddleware, evaluateChallenge);
router.get('/:stageId/hint', authMiddleware, getHint);

module.exports = router;
