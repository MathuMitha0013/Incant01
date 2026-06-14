const User = require('../models/User');

async function getProfile(req, res) {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ user: user.toSafeObject() });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
}

async function completeOnboarding(req, res) {
  try {
    const { mageName, character, avatarSeal } = req.body;
    if (!mageName?.trim()) return res.status(400).json({ message: 'Mage name required' });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        mageName: mageName.trim().slice(0, 20),
        character,
        avatarSeal,
        onboardingComplete: true,
        tutorialSeen: true,
        // Demo: pre-seed 30% clearInstructions after stage 0
        'skillProgress.clearInstructions': 30,
      },
      { new: true }
    );

    res.json({ user: user.toSafeObject() });
  } catch (err) {
    console.error('Onboarding error:', err);
    res.status(500).json({ message: 'Onboarding failed' });
  }
}

async function getProgress(req, res) {
  try {
    const user = await User.findById(req.user._id).select('xp level streak completedStages currentStage skillProgress');
    res.json({ ...user.toObject() });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch progress' });
  }
}

module.exports = { getProfile, completeOnboarding, getProgress };
