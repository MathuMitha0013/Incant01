const { evaluatePrompt } = require('../services/geminiService');
const { getChallengeContext, getChallengeHint } = require('../services/foundryIQService');
const User = require('../models/User');

async function evaluateChallenge(req, res) {
  try {
    const { stageId, challengeName, objective, skill, baseXP, userPrompt } = req.body;
    const userId = req.user._id;

    if (!userPrompt || userPrompt.trim().length < 10) {
      return res.status(400).json({ success: false, message: 'Incantation too short!' });
    }

    // 1. Fetch grounded rubric from Foundry IQ
    // If Foundry IQ is not configured, rubricContext will be null and Gemini evaluates without it
    let rubricContext = null;
    if (process.env.FOUNDRY_IQ_API_KEY) {
      rubricContext = await getChallengeContext(stageId, challengeName);
    }

    // 2. Evaluate with Gemini (injecting Foundry IQ context)
    const evaluation = await evaluatePrompt({
      userPrompt,
      challenge: challengeName,
      objective,
      skill,
      baseXP: Number(baseXP),
      rubricContext
    });

    // 3. Update user progress in MongoDB
    const user = await User.findById(userId);
    const alreadyCompleted = user.completedStages.includes(stageId);

    if (!alreadyCompleted && evaluation.totalScore >= 50) {
      user.xp += evaluation.xpEarned;
      user.completedStages.push(stageId);
      user.currentStage = Math.max(user.currentStage, Number(stageId) + 1);

      if (skill && user.skillProgress[skill] !== undefined) {
        user.skillProgress[skill] = Math.min(100,
          (user.skillProgress[skill] || 0) + (evaluation.skillProgress || 10)
        );
        user.markModified('skillProgress');
      }

      // Level up: every 500 XP = 1 level
      user.level = Math.floor(user.xp / 500) + 1;

      // Streak update
      const today = new Date().toDateString();
      const lastActive = new Date(user.lastActiveDate).toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      if (lastActive === yesterday) {
        user.streak += 1;
      } else if (lastActive !== today) {
        user.streak = 1;
      }
      user.lastActiveDate = new Date();

      await user.save();
    }

    res.json({
      success: true,
      evaluation,
      alreadyCompleted,
      userStats: {
        xp: user.xp,
        level: user.level,
        streak: user.streak,
        currentStage: user.currentStage,
        completedStages: user.completedStages,
        skillProgress: user.skillProgress
      }
    });

  } catch (err) {
    console.error('Challenge evaluation error:', err);
    res.status(500).json({ success: false, message: 'Spell casting failed. Try again.' });
  }
}

async function getHint(req, res) {
  try {
    if (!process.env.FOUNDRY_IQ_API_KEY) {
      return res.status(503).json({ success: false, message: 'Foundry IQ not configured. Add FOUNDRY_IQ_API_KEY to server/.env' });
    }
    const { stageId } = req.params;
    const { challengeName, hintLevel } = req.query;
    const result = await getChallengeHint(Number(stageId), challengeName, Number(hintLevel) || 1);
    res.json({ success: true, ...result });
  } catch (err) {
    console.error('Hint error:', err.message);
    res.status(500).json({ success: false, message: err.message || 'Hint retrieval failed.' });
  }
}

module.exports = { evaluateChallenge, getHint };
