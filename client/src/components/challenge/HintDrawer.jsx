import React, { useState } from 'react';
import { challengeService } from '../../services/challengeService';
import { Lightbulb, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react';

export default function HintDrawer({ stageId, challengeName }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hintLevel, setHintLevel] = useState(1);
  const [hint, setHint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchHint = async (level) => {
    setLoading(true);
    setError('');
    try {
      const res = await challengeService.getHint(stageId, challengeName, level);
      if (res.hint) {
        setHint(res.hint);
      } else {
        setError('No hint available for this challenge.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch hint from Foundry IQ.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      fetchHint(hintLevel);
    } else {
      setIsOpen(false);
    }
  };

  const handleMoreHint = () => {
    const next = Math.min(3, hintLevel + 1);
    setHintLevel(next);
    fetchHint(next);
  };

  return (
    <div className="rounded-xl border border-incant-purple/20 overflow-hidden">
      <button
        id="hint-drawer-toggle"
        onClick={handleOpen}
        className="w-full flex items-center justify-between px-4 py-3 bg-incant-purple-light text-incant-purple font-semibold text-sm hover:bg-purple-100 transition-colors"
      >
        <span className="flex items-center gap-2">
          <Lightbulb size={16} />
          Mentor Sage Guidance
          <span className="text-xs bg-incant-purple text-white px-2 py-0.5 rounded-full">Foundry IQ</span>
        </span>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {isOpen && (
        <div className="bg-white p-4 space-y-3">
          {loading ? (
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-4 h-4 border-2 border-incant-purple border-t-transparent rounded-full animate-spin" />
              Channeling wisdom from Foundry IQ...
            </div>
          ) : error ? (
            <div className="flex items-start gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
              <AlertTriangle size={15} className="mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          ) : hint ? (
            <>
              <div className="text-sm text-gray-700 leading-relaxed p-3 bg-incant-purple-light rounded-lg border border-incant-purple/15">
                <span className="font-semibold text-incant-purple">Hint {hintLevel}: </span>
                {hint}
              </div>
              {hintLevel < 3 && (
                <button
                  onClick={handleMoreHint}
                  className="text-xs text-incant-purple hover:underline font-medium"
                >
                  Need more help? Get Hint {hintLevel + 1} →
                </button>
              )}
            </>
          ) : null}
        </div>
      )}
    </div>
  );
}
