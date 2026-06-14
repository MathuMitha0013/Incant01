import React, { useState, useEffect } from 'react';
import ProgressBar from '../ui/ProgressBar';

const DIMENSION_LABELS = {
  clarity: { label: 'Clarity', icon: '💡', desc: 'Is the instruction unambiguous?' },
  context: { label: 'Context', icon: '📖', desc: 'Enough background for a good response?' },
  constraints: { label: 'Constraints', icon: '🎯', desc: 'Specific rules and limits defined?' },
  structure: { label: 'Structure', icon: '🏗️', desc: 'Logically organized?' },
  completeness: { label: 'Completeness', icon: '✅', desc: 'Covers all required elements?' },
};

function ScoreCircle({ score }) {
  const [animated, setAnimated] = useState(0);
  const color = score >= 80 ? '#1D9E75' : score >= 60 ? '#EF9F27' : '#D85A30';
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDash = (animated / 100) * circumference;

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const step = (score / duration) * 16;
    const timer = setInterval(() => {
      start += step;
      if (start >= score) {
        start = score;
        clearInterval(timer);
      }
      setAnimated(Math.round(start));
    }, 16);
    return () => clearInterval(timer);
  }, [score]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: 128, height: 128 }}>
        <svg width="128" height="128" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="64" cy="64" r={radius} fill="none" stroke="#f0f0f5" strokeWidth="10" />
          <circle
            cx="64" cy="64" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - strokeDash}
            style={{ transition: 'stroke-dashoffset 0.05s linear' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black" style={{ color }}>{animated}</span>
          <span className="text-xs text-gray-400 font-medium">/100</span>
        </div>
      </div>
      <div className="mt-2 text-sm font-bold" style={{ color }}>
        {score >= 80 ? '🌟 Excellent Spell!' : score >= 60 ? '⚡ Good Attempt' : '🔥 Needs Work'}
      </div>
    </div>
  );
}

export default function EvaluationResult({ evaluation, stageName, skillLabel, baseXP, onCastAgain, onAdvance }) {
  const { totalScore, dimensions, cosmicStrengths, alchemicalCorrections, missingComponents, xpEarned, skillProgress } = evaluation;
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="animate-slide-up space-y-5 pb-8">
      {/* Header */}
      <div className="glass-card p-6 text-center">
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-3 font-semibold">{stageName} · {skillLabel}</p>
        <ScoreCircle score={totalScore} />
        <div className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-incant-purple">
          <span>✨ +{xpEarned} XP</span>
          {skillProgress > 0 && <span className="text-gray-400">·</span>}
          {skillProgress > 0 && <span className="text-incant-teal">{skillLabel} +{skillProgress}%</span>}
        </div>
      </div>

      {/* Dimension bars */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-bold text-gray-700 mb-4 flex items-center gap-2">
          <span>📊</span> Spell Analysis
        </h3>
        <div className="space-y-3">
          {Object.entries(dimensions).map(([key, val]) => {
            const info = DIMENSION_LABELS[key];
            return (
              <div key={key}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-semibold text-gray-600 flex items-center gap-1">
                    {info.icon} {info.label}
                  </span>
                  <span className="text-xs font-bold text-incant-purple">{val}/20</span>
                </div>
                <ProgressBar value={val} max={20} color={val >= 16 ? 'teal' : val >= 12 ? 'purple' : 'amber'} showValue={false} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Cosmic Strengths */}
      {cosmicStrengths?.length > 0 && (
        <div className="glass-card p-5 border border-emerald-100">
          <h3 className="text-sm font-bold text-emerald-700 mb-3 flex items-center gap-2">
            <span>🌟</span> Cosmic Strengths
          </h3>
          <ul className="space-y-2">
            {cosmicStrengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-emerald-500 mt-0.5 flex-shrink-0">●</span> {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Alchemical Corrections */}
      {alchemicalCorrections?.length > 0 && (
        <div className="glass-card p-5 border border-amber-100">
          <h3 className="text-sm font-bold text-amber-700 mb-3 flex items-center gap-2">
            <span>⚗️</span> Alchemical Corrections
          </h3>
          <ul className="space-y-2">
            {alchemicalCorrections.map((c, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-amber-500 mt-0.5 flex-shrink-0">●</span> {c}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Missing components */}
      {missingComponents?.length > 0 && (
        <div className="glass-card p-5 border border-red-100">
          <h3 className="text-sm font-bold text-red-700 mb-3 flex items-center gap-2">
            <span>🔍</span> Missing Core Components
          </h3>
          <div className="flex flex-wrap gap-2">
            {missingComponents.map((m, i) => (
              <span key={i} className="mono-chip">{m}</span>
            ))}
          </div>
        </div>
      )}

      {/* CTAs */}
      <div className="flex gap-3 flex-wrap">
        <button onClick={onCastAgain} className="btn-secondary flex-1 text-sm">
          🪄 Cast Again
        </button>
        <button
          onClick={onAdvance}
          className="btn-primary flex-1 text-sm"
          disabled={totalScore < 50}
          style={{ opacity: totalScore < 50 ? 0.5 : 1 }}
        >
          Lock-In Skill & Advance →
        </button>
      </div>
      {totalScore < 50 && (
        <p className="text-center text-xs text-red-400">Score 50+ to advance. Keep improving your incantation!</p>
      )}
    </div>
  );
}
