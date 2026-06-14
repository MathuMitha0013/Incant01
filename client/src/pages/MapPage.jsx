import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import AdventureMap from '../components/map/AdventureMap';
import ProfileSidebar from '../components/dashboard/ProfileSidebar';
import { SEALS, STAGES } from '../data/stages';
import { Flame, Star, Map } from 'lucide-react';

export default function MapPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) return null;

  const seal = SEALS.find(s => s.id === user.avatarSeal) || SEALS[0];
  const completedStages = user.completedStages || [];
  const currentStage = user.currentStage || 0;
  const progress = `${completedStages.length} / ${STAGES.length}`;

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Top Navigation */}
      <header
        className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-incant-purple/10 flex-shrink-0"
        style={{ background: 'white', zIndex: 20, position: 'relative' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">🪄</span>
          <span className="font-black text-gradient text-lg hidden sm:block">INCANT</span>
        </div>

        {/* Center — progress */}
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5 text-incant-teal font-bold">
            <Map size={14} />
            <span>{progress} Stages</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-incant-purple font-bold">
            <Star size={14} />
            <span>{user.xp || 0} XP</span>
          </div>
          {(user.streak || 0) > 0 && (
            <div className="flex items-center gap-1 text-orange-500 font-bold text-sm">
              <Flame size={14} />
              <span>{user.streak}</span>
            </div>
          )}
        </div>

        {/* Right — user pill */}
        <button
          id="profile-btn"
          onClick={() => setSidebarOpen(o => !o)}
          className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-incant-purple-light transition-colors"
        >
          <span className="text-xl">{seal.emoji}</span>
          <span className="text-sm font-bold text-gray-800 hidden sm:block">
            {user.mageName || 'Apprentice'}
          </span>
          <span className="text-xs text-incant-purple font-bold hidden sm:block">
            Lv.{user.level || 1}
          </span>
        </button>
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar overlay on mobile */}
        {sidebarOpen && (
          <div
            className="absolute inset-0 bg-black/40 z-20 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`
            absolute md:relative z-30 h-full transition-transform duration-300
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}
        >
          <ProfileSidebar />
        </div>

        {/* Map area */}
        <main className="flex-1 overflow-hidden relative">
          {/* Region title overlay */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
            <div
              className="px-4 py-2 rounded-full text-white text-xs font-bold backdrop-blur-sm"
              style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(127,119,221,0.3)' }}
            >
              🗺️ Adventure Map · {STAGES.length} Stages
            </div>
          </div>

          <AdventureMap
            currentStage={currentStage}
            completedStages={completedStages}
          />
        </main>
      </div>
    </div>
  );
}
