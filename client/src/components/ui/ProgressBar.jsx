import React from 'react';

export default function ProgressBar({ value = 0, max = 100, color = 'purple', label, showValue = true, size = 'md' }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };
  const colors = {
    purple: 'from-incant-purple to-incant-purple-dark',
    teal: 'from-incant-teal to-emerald-600',
    amber: 'from-incant-amber to-orange-500',
    coral: 'from-incant-coral to-red-600',
    multi: 'from-incant-purple via-incant-teal to-incant-amber',
  };

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-xs font-medium text-gray-600">{label}</span>}
          {showValue && <span className="text-xs font-bold text-incant-purple">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={`w-full bg-gray-100 rounded-full ${heights[size]} overflow-hidden`}>
        <div
          className={`${heights[size]} rounded-full bg-gradient-to-r ${colors[color] || colors.purple} transition-all duration-700 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
