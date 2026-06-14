import React from 'react';

export default function Badge({ children, variant = 'purple', size = 'sm', className = '' }) {
  const variants = {
    purple: 'bg-incant-purple-light text-incant-purple border border-incant-purple/20',
    teal: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    amber: 'bg-amber-50 text-amber-700 border border-amber-200',
    coral: 'bg-red-50 text-red-700 border border-red-200',
    gold: 'bg-yellow-50 text-yellow-700 border border-yellow-300',
    dark: 'bg-gray-900 text-gray-100 border border-gray-700',
  };

  const sizes = {
    xs: 'text-xs px-2 py-0.5 rounded',
    sm: 'text-xs px-2.5 py-1 rounded-full',
    md: 'text-sm px-3 py-1 rounded-full',
  };

  return (
    <span className={`inline-flex items-center gap-1 font-semibold tracking-wide ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
}
