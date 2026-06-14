import React, { useState, useRef } from 'react';
import { Send, Wand2, RotateCcw } from 'lucide-react';

export default function IncantConsole({ onSubmit, isLoading, placeholder }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  const handleSubmit = () => {
    if (!value.trim() || isLoading) return;
    onSubmit(value.trim());
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSubmit();
  };

  const charCount = value.length;
  const wordCount = value.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="flex flex-col h-full">
      {/* Terminal header */}
      <div className="terminal rounded-t-xl rounded-b-none flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500 opacity-80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500 opacity-80" />
            <span className="w-3 h-3 rounded-full bg-green-500 opacity-80" />
          </div>
          <span className="text-purple-300 text-xs font-mono ml-2">✨ incant_console.spell</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span>{wordCount} words</span>
          <span>{charCount} chars</span>
          <span className="text-gray-600 text-xs">Ctrl+Enter to cast</span>
        </div>
      </div>

      {/* Textarea */}
      <div
        className="terminal rounded-t-none flex-1 flex flex-col"
        style={{ borderTop: '1px solid rgba(127,119,221,0.2)', minHeight: 220 }}
      >
        <div className="px-4 pt-3 pb-1">
          <span className="terminal-prompt text-incant-purple text-xs font-mono">Enter your incantation:</span>
        </div>
        <textarea
          ref={textareaRef}
          id="incant-textarea"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKey}
          disabled={isLoading}
          placeholder={placeholder || "Write your prompt here...\n\nBe specific, clear, and magical! ✨"}
          className="flex-1 bg-transparent text-gray-100 text-sm font-mono px-4 pb-4 resize-none outline-none placeholder-gray-600 leading-relaxed"
          style={{ minHeight: 180 }}
        />
      </div>

      {/* Action bar */}
      <div className="flex gap-2 mt-3">
        <button
          id="clear-spell-btn"
          onClick={() => setValue('')}
          disabled={!value || isLoading}
          className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-gray-200 text-gray-500 text-sm hover:bg-gray-50 transition-colors disabled:opacity-30"
        >
          <RotateCcw size={14} />
          Clear
        </button>
        <button
          id="cast-spell-btn"
          onClick={handleSubmit}
          disabled={!value.trim() || isLoading}
          className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Forging Spell on Gemini...
            </>
          ) : (
            <>
              <Wand2 size={16} />
              Cast Incantation ✨
            </>
          )}
        </button>
      </div>
    </div>
  );
}
