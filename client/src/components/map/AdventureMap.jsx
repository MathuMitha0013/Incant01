import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { STAGES, REGIONS } from '../../data/stages';
import { Lock, CheckCircle2, ChevronRight, Zap } from 'lucide-react';

/* ─── Stage card node ─────────────────────────────────── */
function StageCard({ stage, state, onClick }) {
  const isCompleted = state === 'completed';
  const isCurrent   = state === 'current';
  const isLocked    = state === 'locked';

  return (
    <div
      onClick={isLocked ? undefined : onClick}
      style={{
        position: 'relative',
        display: 'flex', alignItems: 'center', gap: 14,
        padding: '14px 16px',
        borderRadius: 16,
        cursor: isLocked ? 'not-allowed' : 'pointer',
        opacity: isLocked ? 0.45 : 1,
        transition: 'all 0.2s ease',
        background: isCompleted
          ? 'linear-gradient(135deg, rgba(29,158,117,0.15), rgba(29,158,117,0.05))'
          : isCurrent
          ? 'linear-gradient(135deg, rgba(127,119,221,0.2), rgba(83,74,183,0.1))'
          : 'rgba(255,255,255,0.03)',
        border: isCompleted
          ? '1px solid rgba(29,158,117,0.35)'
          : isCurrent
          ? '1px solid rgba(127,119,221,0.5)'
          : '1px solid rgba(255,255,255,0.07)',
        boxShadow: isCurrent
          ? '0 0 24px rgba(127,119,221,0.2), inset 0 1px 0 rgba(255,255,255,0.08)'
          : isCompleted
          ? '0 0 12px rgba(29,158,117,0.1)'
          : 'none',
      }}
      className="stage-card-hover"
    >
      {/* Pulse ring for current */}
      {isCurrent && (
        <div style={{
          position: 'absolute', inset: -2, borderRadius: 18,
          border: '2px solid rgba(127,119,221,0.4)',
          animation: 'map-pulse 2s ease-in-out infinite',
          pointerEvents: 'none',
        }} />
      )}

      {/* Icon badge */}
      <div style={{
        width: 48, height: 48, borderRadius: 14, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22,
        background: isCompleted
          ? 'linear-gradient(135deg, #1D9E75, #15785a)'
          : isCurrent
          ? 'linear-gradient(135deg, #7F77DD, #534AB7)'
          : 'rgba(255,255,255,0.06)',
        border: isCompleted
          ? '1px solid rgba(29,158,117,0.5)'
          : isCurrent
          ? '1px solid rgba(127,119,221,0.6)'
          : '1px solid rgba(255,255,255,0.1)',
        boxShadow: isCurrent ? '0 4px 16px rgba(127,119,221,0.4)' : isCompleted ? '0 4px 12px rgba(29,158,117,0.3)' : 'none',
      }}>
        {isCompleted
          ? <CheckCircle2 size={22} color="white" strokeWidth={2.5} />
          : isLocked
          ? <Lock size={18} color="rgba(255,255,255,0.4)" />
          : stage.emoji}
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
          <span style={{
            fontSize: 11, fontWeight: 700,
            color: isCompleted ? 'rgba(29,158,117,0.8)' : isCurrent ? 'rgba(127,119,221,0.9)' : 'rgba(255,255,255,0.3)',
            letterSpacing: '0.08em',
          }}>
            STAGE {stage.id + 1}
          </span>
          {isCurrent && (
            <span style={{
              fontSize: 9, fontWeight: 800, color: 'white',
              background: 'linear-gradient(90deg, #7F77DD, #534AB7)',
              borderRadius: 100, padding: '2px 7px', letterSpacing: '0.06em',
            }}>NOW</span>
          )}
          {isCompleted && (
            <span style={{
              fontSize: 9, fontWeight: 800, color: '#1D9E75',
              background: 'rgba(29,158,117,0.15)', borderRadius: 100, padding: '2px 7px',
            }}>DONE</span>
          )}
        </div>
        <div style={{
          fontSize: 14, fontWeight: 700,
          color: isLocked ? 'rgba(255,255,255,0.3)' : 'white',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          marginBottom: 2,
        }}>
          {stage.name}
        </div>
        <div style={{
          fontSize: 11, color: 'rgba(255,255,255,0.35)',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {stage.skillLabel}
        </div>
      </div>

      {/* XP + arrow */}
      <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 4,
          fontSize: 12, fontWeight: 700,
          color: isCompleted ? '#1D9E75' : isCurrent ? '#EF9F27' : 'rgba(255,255,255,0.2)',
        }}>
          <Zap size={11} />
          {stage.baseXP}
        </div>
        {!isLocked && (
          <ChevronRight size={16} color={isCurrent ? 'rgba(127,119,221,0.8)' : 'rgba(255,255,255,0.2)'} />
        )}
      </div>
    </div>
  );
}

/* ─── Region header ───────────────────────────────────── */
function RegionHeader({ region, index }) {
  return (
    <div style={{ padding: '8px 4px 12px', marginTop: index === 0 ? 0 : 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
        <span style={{
          fontSize: 11, fontWeight: 800, letterSpacing: '0.14em',
          color: 'rgba(255,255,255,0.25)', whiteSpace: 'nowrap',
        }}>
          {region.emoji} {region.name}
        </span>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
      </div>
    </div>
  );
}

/* ─── Main export ─────────────────────────────────────── */
export default function AdventureMap({ currentStage = 0, completedStages = [] }) {
  const navigate = useNavigate();
  const currentRef = useRef(null);

  const getState = (id) => {
    if (completedStages.includes(id)) return 'completed';
    if (id === currentStage) return 'current';
    return 'locked';
  };

  // Auto-scroll to current stage
  useEffect(() => {
    if (currentRef.current) {
      setTimeout(() => {
        currentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);
    }
  }, [currentStage]);

  // Group stages by region
  const regionGroups = REGIONS.map((region, ri) => ({
    region,
    index: ri,
    stages: STAGES.filter(s => s.region === region.name || Math.floor(s.id / (STAGES.length / REGIONS.length)) === ri),
  }));

  // Fallback: if no region field, just chunk evenly
  const stagesPerRegion = Math.ceil(STAGES.length / REGIONS.length);
  const chunkedGroups = REGIONS.map((region, ri) => ({
    region,
    index: ri,
    stages: STAGES.slice(ri * stagesPerRegion, (ri + 1) * stagesPerRegion),
  }));
  const groups = chunkedGroups.filter(g => g.stages.length > 0);

  const completedCount = completedStages.length;
  const totalPct = Math.round((completedCount / STAGES.length) * 100);

  return (
    <div style={{
      height: '100%',
      background: 'linear-gradient(180deg, #080818 0%, #0e0d28 40%, #0a1a20 100%)',
      overflowY: 'auto', overflowX: 'hidden',
      padding: '0 0 40px',
    }}>

      {/* ── Overall progress bar ── */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 20,
        background: 'rgba(8,8,24,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '12px 20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em' }}>
            OVERALL PROGRESS
          </span>
          <span style={{ fontSize: 12, fontWeight: 800, color: 'rgba(127,119,221,0.9)' }}>
            {completedCount}/{STAGES.length} · {totalPct}%
          </span>
        </div>
        <div style={{ height: 5, background: 'rgba(255,255,255,0.06)', borderRadius: 100, overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: 100,
            width: `${totalPct}%`,
            background: 'linear-gradient(90deg, #7F77DD, #1D9E75)',
            boxShadow: '0 0 10px rgba(127,119,221,0.5)',
            transition: 'width 0.8s cubic-bezier(.4,0,.2,1)',
          }} />
        </div>
      </div>

      {/* ── Stage list ── */}
      <div style={{ maxWidth: 540, margin: '0 auto', padding: '16px 16px 0' }}>
        {groups.map((g, gi) => (
          <div key={g.region.name}>
            <RegionHeader region={g.region} index={gi} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {g.stages.map(stage => {
                const state = getState(stage.id);
                return (
                  <div
                    key={stage.id}
                    ref={state === 'current' ? currentRef : null}
                  >
                    <StageCard
                      stage={stage}
                      state={state}
                      onClick={() => navigate(`/challenge/${stage.id}`)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* End card */}
        <div style={{ marginTop: 24, textAlign: 'center', padding: '24px 16px' }}>
          {completedCount === STAGES.length ? (
            <div style={{ fontSize: 36, marginBottom: 8 }}>🏆</div>
          ) : (
            <div style={{ fontSize: 24, marginBottom: 8, opacity: 0.3 }}>🔮</div>
          )}
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.2)', fontWeight: 600 }}>
            {completedCount === STAGES.length
              ? 'You are a Grand Enchanter!'
              : `${STAGES.length - completedCount} stages remaining`}
          </p>
        </div>
      </div>

      <style>{`
        .stage-card-hover:hover:not([style*="not-allowed"]) {
          transform: translateX(4px);
          border-color: rgba(127,119,221,0.3) !important;
        }
        @keyframes map-pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.02); }
        }
      `}</style>
    </div>
  );
}
