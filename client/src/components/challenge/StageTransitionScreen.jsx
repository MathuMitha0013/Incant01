import React, { useEffect, useState, useRef } from 'react';
import { STAGES, SEALS } from '../../data/stages';

/* ─── helpers ──────────────────────────────────────────── */
function randomBetween(a, b) { return a + Math.random() * (b - a); }

export default function StageTransitionScreen({ fromStage, toStage, xpEarned, seal, onComplete }) {
  const [phase, setPhase]       = useState('enter');   // enter → reveal → celebrate → exit
  const [xpCount, setXpCount]   = useState(0);
  const [stars, setStars]       = useState([]);
  const [sparks, setSparks]     = useState([]);
  const [rings, setRings]       = useState([]);
  const [visible, setVisible]   = useState(true);

  const sealObj   = SEALS.find(s => s.id === seal) || SEALS[0];
  const fromData  = STAGES[fromStage] || STAGES[0];
  const nextData  = STAGES[toStage]   || STAGES[fromStage];
  const isLast    = toStage >= STAGES.length - 1 && fromStage === toStage;

  /* ── static stars ── */
  useEffect(() => {
    setStars(Array.from({ length: 80 }, (_, i) => ({
      id: i, x: Math.random() * 100, y: Math.random() * 100,
      r: randomBetween(0.5, 2.5), dur: randomBetween(1.5, 4), delay: Math.random() * 3,
    })));
  }, []);

  /* ── sparks / confetti ── */
  useEffect(() => {
    setSparks(Array.from({ length: 36 }, (_, i) => {
      const angle = (i / 36) * Math.PI * 2;
      const dist  = randomBetween(80, 260);
      return {
        id: i,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist,
        color: ['#7F77DD','#1D9E75','#EF9F27','#e879f9','#60a5fa','#fff'][i % 6],
        size: randomBetween(5, 12),
        dur:  randomBetween(0.8, 1.6),
      };
    }));
    setRings([1, 2, 3].map(i => ({ id: i, delay: i * 0.18 })));
  }, []);

  /* ── phase timeline ── */
  useEffect(() => {
    const t1 = setTimeout(() => setPhase('reveal'),    500);
    const t2 = setTimeout(() => setPhase('celebrate'), 1400);
    const t3 = setTimeout(() => setPhase('next'),      3200);
    const t4 = setTimeout(() => setPhase('exit'),      5000);
    const t5 = setTimeout(() => { setVisible(false); onComplete(); }, 5700);
    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout);
  }, [onComplete]);

  /* ── XP counter ── */
  useEffect(() => {
    if (phase !== 'celebrate') return;
    let frame = 0;
    const total = 50;
    const id = setInterval(() => {
      frame++;
      setXpCount(Math.round((frame / total) * xpEarned));
      if (frame >= total) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [phase, xpEarned]);

  if (!visible) return null;

  const entering  = phase === 'enter';
  const revealed  = ['reveal','celebrate','next','exit'].includes(phase);
  const celebrated = ['celebrate','next','exit'].includes(phase);
  const showNext  = phase === 'next' || phase === 'exit';
  const exiting   = phase === 'exit';

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'radial-gradient(ellipse at 50% 30%, #1a1060 0%, #0d0820 50%, #060310 100%)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      opacity: exiting ? 0 : 1,
      transition: 'opacity 0.7s cubic-bezier(.4,0,.2,1)',
      overflow: 'hidden',
    }}>

      {/* ── Background stars ── */}
      <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }}>
        {stars.map(s => (
          <circle key={s.id} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="white"
            style={{ animation: `ts-twinkle ${s.dur}s ${s.delay}s ease-in-out infinite alternate`, opacity: 0.6 }} />
        ))}
      </svg>

      {/* ── Ambient glow orbs ── */}
      <div style={{ position:'absolute', top:'10%', left:'20%', width:300, height:300,
        borderRadius:'50%', background:'radial-gradient(circle, rgba(127,119,221,0.12) 0%, transparent 70%)',
        pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'15%', right:'15%', width:250, height:250,
        borderRadius:'50%', background:'radial-gradient(circle, rgba(29,158,117,0.10) 0%, transparent 70%)',
        pointerEvents:'none' }} />

      {/* ── Confetti burst rings ── */}
      {celebrated && rings.map(r => (
        <div key={r.id} style={{
          position:'absolute', top:'50%', left:'50%',
          width: 10, height: 10,
          borderRadius:'50%',
          border: '2px solid rgba(127,119,221,0.5)',
          transform:'translate(-50%,-50%)',
          animation: `ts-ring 1.2s ${r.delay}s ease-out forwards`,
          pointerEvents:'none',
        }} />
      ))}

      {/* ── Spark particles ── */}
      {celebrated && sparks.map(s => (
        <div key={s.id} style={{
          position:'absolute', top:'50%', left:'50%',
          width: s.size, height: s.size,
          borderRadius: '50%',
          background: s.color,
          boxShadow: `0 0 ${s.size*2}px ${s.color}`,
          animation: `ts-spark ${s.dur}s ease-out forwards`,
          '--tx': `${s.tx}px`, '--ty': `${s.ty}px`,
          pointerEvents:'none',
        }} />
      ))}

      {/* ── Main content card ── */}
      <div style={{
        position:'relative', zIndex:10, width:'100%', maxWidth:480,
        padding:'0 24px', display:'flex', flexDirection:'column', alignItems:'center', gap:0,
      }}>

        {/* Stage badge */}
        <div style={{
          display:'inline-flex', alignItems:'center', gap:8,
          background:'rgba(127,119,221,0.12)', border:'1px solid rgba(127,119,221,0.25)',
          borderRadius:100, padding:'6px 20px', marginBottom:28,
          fontSize:11, fontWeight:700, color:'rgba(255,255,255,0.55)', letterSpacing:'0.1em',
          backdropFilter:'blur(12px)',
          opacity: revealed ? 1 : 0, transform: revealed ? 'translateY(0)' : 'translateY(-20px)',
          transition:'opacity 0.5s ease, transform 0.5s ease',
        }}>
          STAGE {fromStage + 1} COMPLETE
        </div>

        {/* Hero area */}
        <div style={{ textAlign:'center', marginBottom:32 }}>
          {/* Seal + glow */}
          <div style={{
            fontSize:72, marginBottom:16, lineHeight:1,
            filter:'drop-shadow(0 0 24px rgba(127,119,221,0.7))',
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'scale(1)' : 'scale(0.4)',
            transition:'opacity 0.6s ease, transform 0.6s cubic-bezier(.175,.885,.32,1.275)',
          }}>
            {sealObj.emoji}
          </div>

          <h1 style={{
            fontSize:'clamp(28px,6vw,42px)', fontWeight:900, color:'white', margin:'0 0 8px',
            textShadow:'0 0 40px rgba(127,119,221,0.5)',
            opacity: revealed ? 1 : 0, transform: revealed ? 'translateY(0)' : 'translateY(20px)',
            transition:'opacity 0.5s 0.1s ease, transform 0.5s 0.1s ease',
            fontFamily:'inherit',
          }}>
            Spell Mastered! ✨
          </h1>
          <p style={{
            fontSize:15, color:'rgba(255,255,255,0.45)', margin:0,
            opacity: revealed ? 1 : 0,
            transition:'opacity 0.5s 0.2s ease',
          }}>
            {fromData.name}
          </p>
        </div>

        {/* XP Card */}
        <div style={{
          width:'100%', background:'rgba(255,255,255,0.04)',
          border:'1px solid rgba(255,255,255,0.10)',
          borderRadius:20, padding:'24px 28px',
          backdropFilter:'blur(24px)',
          boxShadow:'0 32px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
          opacity: revealed ? 1 : 0, transform: revealed ? 'translateY(0)' : 'translateY(30px)',
          transition:'opacity 0.5s 0.15s ease, transform 0.5s 0.15s ease',
          marginBottom: showNext ? 20 : 0,
        }}>
          {!showNext ? (
            /* Climbing state */
            <div style={{ textAlign:'center' }}>
              <div style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.4)', letterSpacing:'0.1em', marginBottom:16 }}>
                ASCENDING TO STAGE {toStage + 1}
              </div>
              {/* Animated trail */}
              <div style={{ display:'flex', justifyContent:'center', gap:8, marginBottom:20 }}>
                {STAGES.slice(0, Math.min(STAGES.length, 8)).map((_, i) => {
                  const done = i <= fromStage;
                  return (
                    <div key={i} style={{
                      width: i === fromStage ? 28 : 8, height:8, borderRadius:100,
                      background: done
                        ? 'linear-gradient(90deg, #7F77DD, #1D9E75)'
                        : 'rgba(255,255,255,0.08)',
                      transition:'all 0.3s ease',
                      boxShadow: done ? '0 0 8px rgba(127,119,221,0.5)' : 'none',
                    }} />
                  );
                })}
              </div>
              <div style={{
                display:'inline-flex', alignItems:'center', gap:10,
                background:'linear-gradient(135deg, rgba(239,159,39,0.15), rgba(127,119,221,0.15))',
                border:'1px solid rgba(239,159,39,0.3)', borderRadius:100, padding:'12px 28px',
              }}>
                <span style={{ fontSize:22 }}>⭐</span>
                <span style={{
                  fontSize:32, fontWeight:900,
                  background:'linear-gradient(90deg, #EF9F27, #e879f9)',
                  WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
                }}>+{xpCount} XP</span>
              </div>
            </div>
          ) : (
            /* Next stage preview */
            <div style={{ display:'flex', alignItems:'center', gap:16 }}>
              <div style={{
                width:56, height:56, borderRadius:16, flexShrink:0,
                background:'linear-gradient(135deg, rgba(127,119,221,0.3), rgba(29,158,117,0.2))',
                border:'1px solid rgba(127,119,221,0.3)',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:28,
              }}>
                {isLast ? '🏆' : nextData.emoji}
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:11, fontWeight:700, color:'rgba(127,119,221,0.7)', letterSpacing:'0.08em', marginBottom:4 }}>
                  {isLast ? 'GRAND FINALE' : `NEXT · STAGE ${toStage + 1}`}
                </div>
                <div style={{ fontSize:17, fontWeight:800, color:'white', marginBottom:3, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
                  {isLast ? 'Adventure Complete!' : nextData.name}
                </div>
                <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
                  {isLast ? 'You are a Grand Enchanter 🪄' : nextData.challenge}
                </div>
              </div>
              <div style={{
                flexShrink:0, display:'flex', alignItems:'center', gap:4,
                background:'rgba(239,159,39,0.15)', border:'1px solid rgba(239,159,39,0.3)',
                borderRadius:100, padding:'4px 12px',
              }}>
                <span style={{ fontSize:12 }}>⭐</span>
                <span style={{ fontSize:14, fontWeight:800, color:'#EF9F27' }}>+{xpEarned}</span>
              </div>
            </div>
          )}
        </div>

        {/* Heading to map hint */}
        {showNext && (
          <div style={{
            fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.3)',
            animation:'ts-fadein 0.4s ease both',
            display:'flex', alignItems:'center', gap:6,
          }}>
            <span style={{ display:'inline-block', animation:'ts-pulse 1.2s ease-in-out infinite' }}>🗺️</span>
            Returning to Adventure Map…
          </div>
        )}
      </div>

      <style>{`
        @keyframes ts-twinkle {
          from { opacity: 0.15; transform: scale(0.8); }
          to   { opacity: 0.9;  transform: scale(1.3); }
        }
        @keyframes ts-ring {
          0%   { width:10px; height:10px; opacity:0.8; transform:translate(-50%,-50%) scale(1); }
          100% { width:500px; height:500px; opacity:0; transform:translate(-50%,-50%) scale(1); }
        }
        @keyframes ts-spark {
          0%   { opacity:1; transform:translate(-50%,-50%) translate(0,0) scale(1); }
          100% { opacity:0; transform:translate(-50%,-50%) translate(var(--tx),var(--ty)) scale(0.2); }
        }
        @keyframes ts-fadein {
          from { opacity:0; transform:translateY(8px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes ts-pulse {
          0%,100% { transform: scale(1); }
          50%     { transform: scale(1.3); }
        }
      `}</style>
    </div>
  );
}
