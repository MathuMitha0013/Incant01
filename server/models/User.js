const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  googleId: { type: String },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String },
  mageName: { type: String, maxlength: 20, default: '' },
  character: { type: String, enum: ['wizard', 'witch'], default: 'wizard' },
  avatarSeal: {
    type: String,
    enum: ['arcane_owl','mystic_fox','spell_orb','rune_raven','phoenix_quill','cosmic_cat','ai_dragon','enchanted_book','grand_enchanter'],
    default: 'arcane_owl'
  },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  currentStage: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  lastActiveDate: { type: Date, default: Date.now },
  completedStages: [{ type: Number }],
  achievements: [{ id: String, name: String, earnedAt: Date }],
  skillProgress: {
    clearInstructions: { type: Number, default: 0 },
    rolePrompting: { type: Number, default: 0 },
    providingContext: { type: Number, default: 0 },
    audienceTargeting: { type: Number, default: 0 },
    creativeConstraints: { type: Number, default: 0 },
    formatting: { type: Number, default: 0 },
    decisionMaking: { type: Number, default: 0 },
    taskDefinition: { type: Number, default: 0 },
    personalization: { type: Number, default: 0 },
    structuredPrompting: { type: Number, default: 0 },
    informationExtraction: { type: Number, default: 0 },
    constraintBased: { type: Number, default: 0 },
    technicalPrompting: { type: Number, default: 0 },
    multiStep: { type: Number, default: 0 },
    masterPromptEngineering: { type: Number, default: 0 }
  },
  onboardingComplete: { type: Boolean, default: false },
  tutorialSeen: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

UserSchema.pre('save', async function(next) {
  if (this.isModified('password') && this.password) {
    this.password = await bcrypt.hash(this.password, 12);
  }
  next();
});

UserSchema.methods.comparePassword = async function(candidate) {
  return bcrypt.compare(candidate, this.password);
};

UserSchema.methods.toSafeObject = function() {
  const obj = this.toObject();
  delete obj.password;
  delete obj.__v;
  return obj;
};

module.exports = mongoose.model('User', UserSchema);
