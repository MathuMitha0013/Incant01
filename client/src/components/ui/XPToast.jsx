import React, { useEffect, useState } from 'react';

export default function XPToast({ xp, skill, onDone }) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const steps = 40;
    const increment = xp / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(xp, Math.round(current + increment));
      setDisplayed(current);
      if (step >= steps) {
        clearInterval(timer);
        setTimeout(onDone, 2000);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [xp, onDone]);

  return (
    <div className="fixed top-6 right-6 z-50 animate-bounce-in">
      <div className="glass-card px-6 py-4 border-2 border-incant-purple shadow-2xl">
        <div className="flex items-center gap-3">
          <span className="text-3xl">✨</span>
          <div>
            <div className="text-2xl font-black text-gradient">+{displayed} XP</div>
            {skill && (
              <div className="text-xs text-gray-500 mt-0.5">{skill} improved!</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
