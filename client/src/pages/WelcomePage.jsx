import React from 'react';
import { useNavigate } from 'react-router-dom';
import ParticleBackground from '../components/ui/ParticleBackground';

const FEATURES = [
  { emoji: '🗺️', title: 'Adventure Map', desc: '16 magical challenges on a winding journey through the enchanted realm' },
  { emoji: '🤖', title: 'Gemini AI Evaluation', desc: 'Your spells are scored across 5 dimensions by Google Gemini in real-time' },
  { emoji: '💡', title: 'Mentor Sage Hints', desc: 'Foundry IQ grounds every hint with verified prompt engineering knowledge' },
  { emoji: '⭐', title: 'XP & Mastery', desc: 'Earn XP, level up, and track your skill mastery across 15 spell arts' },
];

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0d0d2b 0%, #1a1a4e 40%, #2d1b4e 70%, #1a2e3e 100%)' }}
    >
      <ParticleBackground count={50} />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🪄</span>
          <span className="text-white font-black text-xl tracking-tight">INCANT</span>
        </div>
        <button
          id="nav-signin-btn"
          onClick={() => navigate('/auth')}
          className="text-purple-300 hover:text-white text-sm font-semibold transition-colors px-4 py-2 rounded-lg hover:bg-white/10"
        >
          Sign In
        </button>
      </nav>

      {/* Hero */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-20">

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl font-black text-white mb-4 leading-none tracking-tight">
          Where Prompts
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #a78bfa, #7c3aed, #1D9E75)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Become Spells
          </span>
        </h1>

        <p className="text-white/60 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
          Master the art of Prompt Engineering through a gamified magical academy.
          Write incantations, earn XP, and ascend to Grand Enchanter.
        </p>

        {/* CTA */}
        <div className="flex justify-center mb-16">
          <button
            id="begin-journey-btn"
            onClick={() => navigate('/auth')}
            className="px-8 py-4 rounded-2xl font-bold text-white text-lg shadow-2xl transition-all hover:scale-105 hover:shadow-purple-500/30"
            style={{ background: 'linear-gradient(135deg, #7F77DD, #534AB7)', boxShadow: '0 8px 32px rgba(127,119,221,0.4)' }}
          >
            ✨ Begin Your Journey
          </button>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl w-full">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="p-5 rounded-2xl text-left transition-all hover:scale-105"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="text-3xl mb-3">{f.emoji}</div>
              <h3 className="text-white font-bold text-sm mb-1">{f.title}</h3>
              <p className="text-white/50 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom band */}
      <div className="relative z-10 text-center pb-6 text-white/30 text-xs">
        Built with 🧙 Google Gemini · Foundry IQ · MERN Stack
      </div>
    </div>
  );
}
