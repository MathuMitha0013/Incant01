import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';

export default function CelebrationScreen({ xpEarned, stageName, skillLabel, onContinue, onRetry }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Confetti burst
    const end = Date.now() + 2000;
    const colors = ['#7F77DD', '#1D9E75', '#EF9F27', '#D85A30', '#B8B4F5'];

    function frame() {
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    }
    frame();

    // Also big center burst
    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
        colors,
        scalar: 1.2,
      });
    }, 300);

    // XP count-up
    const duration = 1500;
    const steps = 50;
    const increment = xpEarned / steps;
    let current = 0;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      current = Math.min(xpEarned, Math.round(current + increment));
      setCount(current);
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    // Auto dismiss after 6s
    const dismiss = setTimeout(() => {
      setVisible(false);
      setTimeout(onContinue, 300);
    }, 6000);

    return () => {
      clearInterval(timer);
      clearTimeout(dismiss);
    };
  }, [xpEarned, onContinue]);

  if (!visible) return null;

  return (
    <div className="celebration-overlay" onClick={(e) => e.stopPropagation()}>
      <div
        className="glass-card p-8 mx-4 text-center max-w-md w-full animate-bounce-in"
        style={{ background: 'rgba(255,255,255,0.97)', border: '2px solid rgba(127,119,221,0.3)' }}
      >
        {/* Stars */}
        <div className="flex justify-center gap-2 mb-4">
          {[1,2,3].map(i => (
            <span key={i} className="text-3xl" style={{ animation: `bounce-in 0.6s ${i * 0.15}s both` }}>⭐</span>
          ))}
        </div>

        <h2 className="text-2xl font-black text-gradient mb-1">Spell Cast Successfully!</h2>
        <p className="text-gray-500 text-sm mb-6">{stageName} · {skillLabel}</p>

        {/* XP display */}
        <div
          className="text-6xl font-black text-gradient-gold mb-2"
          style={{ animation: 'count-up 0.5s ease-out' }}
        >
          +{count} XP
        </div>
        <p className="text-gray-400 text-sm mb-8">Your incantation resonates with power!</p>

        {/* Buttons */}
        <div className="flex gap-3 justify-center flex-wrap">
          <button
            onClick={onRetry}
            className="btn-secondary text-sm"
          >
            ✏️ Improve Spell
          </button>
          <button
            onClick={onContinue}
            className="btn-primary text-sm"
          >
            Continue Journey →
          </button>
        </div>
      </div>
    </div>
  );
}
