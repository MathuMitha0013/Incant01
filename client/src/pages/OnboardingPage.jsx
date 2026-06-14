import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import { SEALS } from '../data/stages';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const STEPS = ['Character', 'Spirit Seal', 'Mage Name', 'Tutorial'];

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {STEPS.map((s, i) => (
        <React.Fragment key={s}>
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                i < current ? 'bg-incant-teal text-white' :
                i === current ? 'bg-incant-purple text-white shadow-lg shadow-incant-purple/30' :
                'bg-gray-100 text-gray-400'
              }`}
            >
              {i < current ? '✓' : i + 1}
            </div>
            <span className={`text-xs mt-1 font-medium ${i === current ? 'text-incant-purple' : 'text-gray-400'}`}>{s}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`w-8 h-0.5 mb-5 ${i < current ? 'bg-incant-teal' : 'bg-gray-200'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

const TUTORIAL_STEPS = [
  { icon: '🗺️', title: 'The Adventure Map', desc: 'Navigate through 16 magical locations. Complete stages in order to unlock new areas.' },
  { icon: '✍️', title: 'Write Incantations', desc: 'Each challenge asks you to write a prompt. Be clear, specific, and creative!' },
  { icon: '⭐', title: 'Earn XP & Level Up', desc: 'Gemini AI scores your prompt across 5 dimensions. Score 50+ to advance and earn XP!' },
];

export default function OnboardingPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [character, setCharacter] = useState('wizard');
  const [seal, setSeal] = useState('arcane_owl');
  const [mageName, setMageName] = useState('');
  const [tutorialStep, setTutorialStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleComplete = async () => {
    if (!mageName.trim()) { setError('Enter your mage name!'); return; }
    setLoading(true);
    try {
      const data = await userService.completeOnboarding({ mageName: mageName.trim(), character, avatarSeal: seal });
      updateUser({ ...data.user, onboardingComplete: true });
      navigate('/map');
    } catch (err) {
      setError('Failed to save. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectedSeal = SEALS.find(s => s.id === seal);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative"
      style={{ background: 'linear-gradient(135deg, #F8F7FF 0%, #EEEDFE 100%)' }}
    >
      <div className="w-full max-w-lg">
        <div className="text-center mb-6">
          <span className="text-4xl">🪄</span>
          <h1 className="text-2xl font-black text-gradient mt-2">Welcome to INCANT</h1>
          <p className="text-gray-500 text-sm">Let's set up your magical identity</p>
        </div>

        <StepIndicator current={step} />

        <div className="glass-card p-8">
          {/* Step 0: Character */}
          {step === 0 && (
            <div className="text-center">
              <h2 className="text-xl font-black text-gray-900 mb-2">Choose Your Character</h2>
              <p className="text-gray-500 text-sm mb-8">Who will you be in the magical academy?</p>
              <div className="flex gap-6 justify-center">
                {[
                  { id: 'wizard', emoji: '🧙', name: 'Wizard', desc: 'The Analytical Caster' },
                  { id: 'witch', emoji: '🧙‍♀️', name: 'Witch', desc: 'The Creative Enchantress' },
                ].map(c => (
                  <button
                    key={c.id}
                    id={`char-${c.id}`}
                    onClick={() => setCharacter(c.id)}
                    className={`flex-1 p-6 rounded-2xl border-2 transition-all hover:scale-105 ${
                      character === c.id
                        ? 'border-incant-purple bg-incant-purple-light shadow-lg shadow-incant-purple/20'
                        : 'border-gray-200 bg-white hover:border-incant-purple/40'
                    }`}
                  >
                    <div className="text-6xl mb-3">{c.emoji}</div>
                    <div className="font-black text-gray-900">{c.name}</div>
                    <div className="text-xs text-gray-500 mt-1">{c.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Seal */}
          {step === 1 && (
            <div>
              <h2 className="text-xl font-black text-gray-900 mb-1 text-center">Choose Your Spirit Seal</h2>
              <p className="text-gray-500 text-sm mb-6 text-center">Your familiar companion throughout the journey</p>
              <div className="grid grid-cols-3 gap-3">
                {SEALS.map(s => (
                  <button
                    key={s.id}
                    id={`seal-${s.id}`}
                    onClick={() => setSeal(s.id)}
                    title={s.tagline}
                    className={`p-3 rounded-xl border-2 transition-all hover:scale-105 flex flex-col items-center group ${
                      seal === s.id
                        ? 'border-incant-purple bg-incant-purple-light'
                        : 'border-gray-200 bg-white hover:border-incant-purple/40'
                    }`}
                  >
                    <span className="text-3xl mb-1">{s.emoji}</span>
                    <span className="text-xs font-bold text-gray-700 text-center leading-tight">{s.name}</span>
                    <span className="text-xs text-gray-400 text-center mt-0.5 hidden group-hover:block absolute bg-gray-900 text-white p-2 rounded-lg z-10 max-w-32 leading-tight">
                      {s.tagline}
                    </span>
                  </button>
                ))}
              </div>
              {selectedSeal && (
                <div className="mt-4 p-3 bg-incant-purple-light rounded-xl text-center">
                  <span className="text-sm text-incant-purple font-semibold">"{selectedSeal.tagline}"</span>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Mage Name */}
          {step === 2 && (
            <div className="text-center">
              <h2 className="text-xl font-black text-gray-900 mb-2">Your Mage Name</h2>
              <p className="text-gray-500 text-sm mb-6">This will appear on the leaderboard and your profile</p>
              <div className="text-6xl mb-4">{SEALS.find(s => s.id === seal)?.emoji}</div>
              <input
                id="mage-name-input"
                type="text"
                value={mageName}
                onChange={e => setMageName(e.target.value.slice(0, 20))}
                placeholder="Enter your mage name..."
                maxLength={20}
                className="w-full text-center text-xl font-black py-4 px-6 rounded-2xl border-2 border-incant-purple/30 focus:outline-none focus:border-incant-purple bg-incant-purple-light/30 placeholder-gray-300"
              />
              <p className="text-xs text-gray-400 mt-2">{mageName.length}/20 characters</p>
              {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
            </div>
          )}

          {/* Step 3: Tutorial */}
          {step === 3 && (
            <div className="text-center">
              <h2 className="text-xl font-black text-gray-900 mb-6">How INCANT Works</h2>
              <div
                className="rounded-2xl p-6 mb-6"
                style={{ background: 'linear-gradient(135deg, #7F77DD15, #1D9E7510)' }}
              >
                <div className="text-5xl mb-4">{TUTORIAL_STEPS[tutorialStep].icon}</div>
                <h3 className="text-lg font-black text-gray-900 mb-2">{TUTORIAL_STEPS[tutorialStep].title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{TUTORIAL_STEPS[tutorialStep].desc}</p>
              </div>
              <div className="flex gap-2 justify-center mb-4">
                {TUTORIAL_STEPS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTutorialStep(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === tutorialStep ? 'bg-incant-purple w-6' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
              {tutorialStep < TUTORIAL_STEPS.length - 1 ? (
                <button onClick={() => setTutorialStep(t => t + 1)} className="text-incant-purple text-sm font-bold hover:underline">
                  Next →
                </button>
              ) : (
                <button
                  id="start-adventure-btn"
                  onClick={handleComplete}
                  disabled={loading}
                  className="btn-primary w-full mt-2"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Enchanting your profile...
                    </span>
                  ) : '🗺️ Start Adventure!'}
                </button>
              )}
            </div>
          )}

          {/* Navigation */}
          {step < 3 && (
            <div className="flex justify-between mt-8">
              {step > 0 ? (
                <button
                  onClick={() => setStep(s => s - 1)}
                  className="flex items-center gap-1 text-gray-500 hover:text-incant-purple text-sm font-semibold transition-colors"
                >
                  <ChevronLeft size={16} /> Back
                </button>
              ) : <div />}
              <button
                id="onboarding-next-btn"
                onClick={() => setStep(s => s + 1)}
                className="btn-primary text-sm flex items-center gap-1.5"
              >
                {step === 2 ? 'View Tutorial' : 'Next'} <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
