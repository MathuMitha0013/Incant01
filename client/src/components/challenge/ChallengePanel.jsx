import React from 'react';
import { DIFFICULTY_COLORS } from '../../data/stages';
import Badge from '../ui/Badge';
import { BookOpen, Target } from 'lucide-react';

export default function ChallengePanel({ stage }) {
  return (
    <div className="space-y-5">
      {/* Stage header */}
      <div>
        <div className="flex items-center gap-2 flex-wrap mb-2">
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-full ${DIFFICULTY_COLORS[stage.difficulty]}`}
          >
            {stage.difficulty}
          </span>
          <span className="skill-label">{stage.skillLabel}</span>
          <span className="text-xs text-gray-400 font-medium">{stage.baseXP} XP</span>
        </div>
        <h1 className="text-xl font-black text-gray-900 leading-tight">
          {stage.emoji} {stage.challenge}
        </h1>
        <p className="text-sm text-incant-purple font-medium mt-1">{stage.name}</p>
      </div>

      {/* Scenario */}
      <div className="glass-card p-5 border border-incant-purple/15">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen size={15} className="text-incant-purple" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-incant-purple">The Scenario</h3>
        </div>
        <p className="text-sm text-gray-700 leading-relaxed">{stage.scenario}</p>
      </div>

      {/* Objective */}
      <div className="bg-gradient-to-br from-incant-purple-light to-white rounded-xl p-5 border border-incant-purple/20">
        <div className="flex items-center gap-2 mb-3">
          <Target size={15} className="text-incant-purple" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-incant-purple">Your Objective</h3>
        </div>
        <p className="text-sm text-gray-800 font-medium leading-relaxed">{stage.objective}</p>
      </div>

      {/* Scoring hint */}
      <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-200">
        <span className="text-xl">⚗️</span>
        <div>
          <p className="text-xs font-bold text-amber-700 mb-1">Evaluation Dimensions</p>
          <p className="text-xs text-amber-600">Clarity · Context · Constraints · Structure · Completeness (20pts each)</p>
        </div>
      </div>
    </div>
  );
}
