import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../ui/ProgressBar';
import { SEALS } from '../../data/stages';
import { Flame, Star, Trophy, LogOut } from 'lucide-react';

const SKILL_KEYS = [
  { key: 'clearInstructions', label: 'Clear Instructions' },
  { key: 'rolePrompting', label: 'Role Prompting' },
  { key: 'providingContext', label: 'Context' },
  { key: 'audienceTargeting', label: 'Audience' },
  { key: 'creativeConstraints', label: 'Creativity' },
  { key: 'formatting', label: 'Formatting' },
  { key: 'decisionMaking', label: 'Decision-Making' },
  { key: 'structuredPrompting', label: 'Structure' },
];

export default function ProfileSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const seal = SEALS.find(s => s.id === user.avatarSeal) || SEALS[0];
  const xpForCurrentLevel = (user.level - 1) * 500;
  const xpForNextLevel = user.level * 500;
  const levelProgress = ((user.xp - xpForCurrentLevel) / 500) * 100;
  const completedCount = (user.completedStages || []).length;

  return (
    <aside className="h-full flex flex-col bg-white border-r border-incant-purple/10 overflow-y-auto" style={{ width: 280 }}>
      {/* Profile header */}
      <div
        className="p-5 text-center"
        style={{ background: 'linear-gradient(135deg, #7F77DD, #534AB7)' }}
      >
        <div className="text-5xl mb-2">{seal.emoji}</div>
        <div className="text-white font-black text-lg">{user.mageName || 'Apprentice'}</div>
        <div className="text-purple-200 text-xs mb-3">{seal.name} · {user.character === 'witch' ? '🧙‍♀️ Witch' : '🧙 Wizard'}</div>
        <div className="text-white/70 text-xs italic">"{seal.tagline}"</div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 border-b border-incant-purple/10">
        {[
          { icon: <Star size={16} />, value: user.xp || 0, label: 'XP', color: 'text-incant-purple' },
          { icon: <Flame size={16} />, value: user.streak || 0, label: 'Streak', color: 'text-orange-500' },
          { icon: <Trophy size={16} />, value: completedCount, label: 'Stages', color: 'text-incant-teal' },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col items-center py-4 border-r last:border-r-0 border-incant-purple/10">
            <span className={stat.color}>{stat.icon}</span>
            <span className="text-lg font-black text-gray-900 mt-1">{stat.value}</span>
            <span className="text-xs text-gray-400">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Level progress */}
      <div className="p-4 border-b border-incant-purple/10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-gray-600">Level {user.level || 1}</span>
          <span className="text-xs text-gray-400">{user.xp || 0} / {xpForNextLevel} XP</span>
        </div>
        <ProgressBar value={levelProgress} max={100} color="purple" showValue={false} size="md" />
        <p className="text-xs text-gray-400 mt-1">
          {Math.max(0, xpForNextLevel - (user.xp || 0))} XP to Level {(user.level || 1) + 1}
        </p>
      </div>

      {/* Grimoire Mastery */}
      <div className="p-4 flex-1">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">📚 Grimoire Mastery</h3>
        <div className="space-y-3">
          {SKILL_KEYS.map(({ key, label }) => {
            const val = user.skillProgress?.[key] || 0;
            return (
              <div key={key}>
                <ProgressBar
                  value={val}
                  max={100}
                  label={label}
                  color={val >= 70 ? 'teal' : 'purple'}
                  size="sm"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-incant-purple/10">
        <button
          id="logout-btn"
          onClick={() => { logout(); navigate('/'); }}
          className="w-full flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-red-500 transition-colors py-2 rounded-lg hover:bg-red-50"
        >
          <LogOut size={14} /> Log Out
        </button>
      </div>
    </aside>
  );
}
