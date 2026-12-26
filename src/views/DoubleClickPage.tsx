"use client";

import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/DoubleClickPage.json';
import { useState, useRef, useEffect, useCallback } from 'react';

// ─── More Tools ───────────────────────────────────────────────────────────────
interface ToolLink { label: string; href: string; icon: React.ReactNode; }

const MORE_TOOLS: ToolLink[] = [
  { label: 'Mouse Packet Loss', href: '/mouse-packet-loss', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M12 2a7 7 0 0 1 7 7v6a7 7 0 0 1-14 0V9a7 7 0 0 1 7-7z"/><line x1="12" y1="6" x2="12" y2="10"/><circle cx="12" cy="14" r="1" fill="currentColor"/></svg> },
  { label: 'Spacebar Counter', href: '/spacebar', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="15" x2="18" y2="15"/></svg> },
  { label: 'Aim Trainer', href: '/aim-trainer', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg> },
  { label: 'Keyboard Packet Loss', href: '/keyboard-packet-loss', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M8 15h8M7 11h2m3 0h2m3 0h-1"/></svg> },
  { label: 'Reaction Time', href: '/reaction-time', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
  { label: 'Scroll Test', href: '/scroll-test', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><circle cx="12" cy="12" r="9"/><path d="M9 11l3-3 3 3"/><path d="M9 13l3 3 3-3"/></svg> },
  { label: 'Double Click', href: '/double-click', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M12 2a7 7 0 0 1 7 7v6a7 7 0 0 1-14 0V9a7 7 0 0 1 7-7z"/><line x1="12" y1="6" x2="12" y2="10"/></svg> },
  { label: '3D Aim Trainer', href: '/3d-aim-trainer', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><circle cx="12" cy="12" r="3"/><path d="M3 12h3m12 0h3M12 3v3m0 12v3"/><circle cx="12" cy="12" r="8" opacity=".4"/></svg> },
  { label: 'Mouse Accuracy', href: '/mouse-accuracy', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M12 2a7 7 0 0 1 7 7v6a7 7 0 0 1-14 0V9a7 7 0 0 1 7-7z"/><path d="M12 2v10"/></svg> },
  { label: 'Key Visualizer', href: '/key-visualizer', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h1m4 0h1m4 0h1M6 13h1m4 0h1m4 0h1"/></svg> },
  { label: 'F1 Reaction', href: '/f1-reaction', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> },
  { label: 'Space Defense', href: '/space-defense', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> },
  { label: 'Accuracy Test', href: '/accuracy', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> },
  { label: 'CPS Rush', href: '/cps-rush', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M12 2a7 7 0 0 1 7 7v6a7 7 0 0 1-14 0V9a7 7 0 0 1 7-7z"/><path d="M12 12v-4"/><circle cx="12" cy="14" r="1" fill="currentColor"/></svg> },
  { label: 'Voyager Game', href: '/voyager-game', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M12 2L8 10H2l5 4-2 8 7-4 7 4-2-8 5-4h-6z"/></svg> },
  { label: 'Space Waves', href: '/space-waves', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M2 12h4l3-9 5 18 3-9h5"/></svg> },
  { label: 'APM Drill', href: '/apm-drill', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> },
  { label: 'Speaker Test', href: '/speaker-test', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg> },
  { label: 'Dead Pixel Test', href: '/dead-pixel-test', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg> },
  { label: 'Hz & Speed Test', href: '/hz-test', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> },




];

// ─── Types ───────────────────────────────────────────────────────────────────
interface DifficultyConfig {
  label: string;
  threshold: number;
  color: string;
}

const DIFFICULTIES: Record<string, DifficultyConfig> = {
  easy:   { label: 'Easy',   threshold: 600, color: 'var(--neon-green)'  },
  normal: { label: 'Normal', threshold: 500, color: 'var(--neon-cyan)'   },
  hard:   { label: 'Hard',   threshold: 350, color: 'var(--neon-orange)' },
  pro:    { label: 'Pro',    threshold: 250, color: 'var(--neon-red)'    },
};

const getRating = (ms: number) => {
  if (ms < 80)  return { label: '🔥 Lightning', color: 'var(--neon-red)'       };
  if (ms < 150) return { label: '⚡ Fast',      color: 'var(--neon-orange)'    };
  if (ms < 250) return { label: '✅ Normal',    color: 'var(--neon-green)'     };
  return              { label: '🐢 Slow',       color: 'var(--text-secondary)' };
};

function median(arr: number[]): number {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 !== 0 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
}

function stdDev(arr: number[]): number {
  if (arr.length < 2) return 0;
  const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
  const variance = arr.reduce((s, v) => s + (v - mean) ** 2, 0) / arr.length;
  return Math.round(Math.sqrt(variance));
}

// ─── Sound engine (Web Audio API — no external files needed) ────────────────
function useClickSounds(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtxClass) return null;
    if (!ctxRef.current) ctxRef.current = new AudioCtxClass();
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const tone = useCallback((freqStart: number, freqEnd: number, duration: number, volume: number, type: OscillatorType = 'sine') => {
    if (!enabled) return;
    try {
      const ctx = getCtx();
      if (!ctx) return;
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, ctx.currentTime);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 1), ctx.currentTime + duration * 0.7);
      }
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio blocked or unsupported — fail silently, never break the UI
    }
  }, [enabled, getCtx]);

  const playArm    = useCallback(() => tone(520, 520, 0.06, 0.08, 'square'),  [tone]);
  const playSuccess = useCallback(() => tone(880, 1320, 0.16, 0.16, 'sine'),  [tone]);
  const playFail    = useCallback(() => tone(180, 90,  0.22, 0.12, 'sawtooth'), [tone]);

  return { playArm, playSuccess, playFail };
}

// ─── JSON-LD schemas ──────────────────────────────────────────────────────────
export const FAQ_ITEMS = [
  { q: 'What is a Double Click Test?',                              a: 'A Double Click Test measures the millisecond interval between two consecutive mouse clicks to verify your hardware and reflexes can produce a valid double-click within the OS threshold.' },
  { q: 'What is the default double-click speed in Windows?',        a: 'Windows defaults to a 500 ms threshold. You can adjust it in Control Panel → Mouse → Buttons → Double-click speed.' },
  { q: 'What is the default double-click speed on macOS?',          a: 'macOS uses a similar ~500 ms default. Change it in System Preferences → Accessibility → Pointer Control → Double-click speed.' },
  { q: 'How do I change double-click speed on Linux?',              a: 'On GNOME, use: gsettings set org.gnome.desktop.peripherals.mouse double-click <ms>. KDE users can adjust it in System Settings → Input Devices → Mouse.' },
  { q: 'What interval is considered a fast double click?',          a: 'Intervals below 150 ms are considered fast. Elite competitive gamers often achieve under 80 ms with optical-switch mice.' },
  { q: 'Can I use this tool on mobile?',                            a: 'Yes. The tap zone works on touchscreen devices. Results may differ slightly from desktop mouse clicks due to touch debounce in mobile browsers.' }
];

// ─── SEO head injection (no next/head needed) ─────────────────────────────────
// ─── Ripple Component ─────────────────────────────────────────────────────────
interface Ripple { id: number; x: number; y: number }

function RippleEffect({ ripples }: { ripples: Ripple[] }) {
  return (
    <>
      {ripples.map(r => (
        <span
          key={r.id}
          style={{
            position: 'absolute',
            left: r.x,
            top: r.y,
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: 'var(--neon-cyan)',
            transform: 'translate(-50%, -50%) scale(0)',
            animation: 'rippleExpand 0.6s ease-out forwards',
            pointerEvents: 'none',
          }}
        />
      ))}
    </>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function DoubleClickPage() {
  const { tr } = usePageI18n(pageDict);
  const [results, setResults]           = useState<number[]>([]);
  const [lastInterval, setLastInterval] = useState<number | null>(null);
  const [status, setStatus]             = useState('');
  const [difficulty, setDifficulty]     = useState<string>('normal');
  const [successAnim, setSuccessAnim]   = useState(false);
  const [ripples, setRipples]           = useState<Ripple[]>([]);
  const [soundOn, setSoundOn]           = useState(true);
  const [openFaq, setOpenFaq]           = useState<number | null>(null);
  const [stats, setStats]               = useState({
    totalAttempts: 0,
    successes:     0,
    failures:      0,
    currentStreak: 0,
    bestStreak:    0,
  });

  const { playArm, playSuccess, playFail } = useClickSounds(soundOn);

  const lastClick = useRef<number>(0);
  const rippleId  = useRef(0);
  const zoneRef   = useRef<HTMLDivElement>(null);

  const THRESHOLD = DIFFICULTIES[difficulty].threshold;

  // Inject animation keyframes once
  useEffect(() => {
    const id = 'double-click-styles';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = `
      @keyframes rippleExpand {
        0%   { transform: translate(-50%,-50%) scale(0);  opacity: 0.8; }
        100% { transform: translate(-50%,-50%) scale(18); opacity: 0;   }
      }
      @keyframes successPulse {
        0%   { box-shadow: 0 0 0px  0px rgba(0,245,255,0);    transform: scale(1);     }
        30%  { box-shadow: 0 0 32px 12px rgba(0,245,255,0.35); transform: scale(1.025); }
        60%  { box-shadow: 0 0 18px 6px  rgba(0,245,255,0.18); transform: scale(1.01);  }
        100% { box-shadow: 0 0 0px  0px rgba(0,245,255,0);    transform: scale(1);     }
      }
    `;
    document.head.appendChild(style);
  }, []);

  const triggerSuccess = useCallback((clientX: number, clientY: number) => {
    setSuccessAnim(true);
    setTimeout(() => setSuccessAnim(false), 700);

    if (zoneRef.current) {
      const rect = zoneRef.current.getBoundingClientRect();
      const id   = ++rippleId.current;
      setRipples(prev => [...prev, { id, x: clientX - rect.left, y: clientY - rect.top }]);
      setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 650);
    }
  }, []);

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const now  = performance.now();
    const diff = now - lastClick.current;

    if (lastClick.current > 0 && diff < THRESHOLD) {
      const ms = Math.round(diff);
      setLastInterval(ms);
      setResults(prev => [ms, ...prev.slice(0, 19)]);
      setStatus(`✅ Double click! ${ms}ms interval`);
      lastClick.current = 0;
      triggerSuccess(e.clientX, e.clientY);
      playSuccess();
      setStats(prev => {
        const newStreak = prev.currentStreak + 1;
        return {
          ...prev,
          totalAttempts: prev.totalAttempts + 1,
          successes:     prev.successes + 1,
          currentStreak: newStreak,
          bestStreak:    Math.max(prev.bestStreak, newStreak),
        };
      });
    } else {
      if (lastClick.current > 0) {
        setStats(prev => ({
          ...prev,
          totalAttempts: prev.totalAttempts + 1,
          failures:      prev.failures + 1,
          currentStreak: 0,
        }));
      }
      lastClick.current = now;
      setStatus('🖱️ Click again quickly!');
      playArm();
      setTimeout(() => {
        if (performance.now() - lastClick.current >= THRESHOLD) {
          setStatus('⏱️ Too slow — try again!');
          lastClick.current = 0;
          playFail();
        }
      }, THRESHOLD);
    }
  }, [THRESHOLD, triggerSuccess, playArm, playSuccess, playFail]);

  const handleReset = () => {
    setResults([]);
    setLastInterval(null);
    setStatus('');
    lastClick.current = 0;
    setStats({ totalAttempts: 0, successes: 0, failures: 0, currentStreak: 0, bestStreak: 0 });
  };

  // Derived stats
  const avg         = results.length > 0 ? Math.round(results.reduce((a, b) => a + b, 0) / results.length) : null;
  const best        = results.length > 0 ? Math.min(...results) : null;
  const successRate = stats.totalAttempts > 0 ? Math.round((stats.successes / stats.totalAttempts) * 100) : 0;
  const medianVal   = results.length > 0 ? median(results) : null;
  const slowest     = results.length > 0 ? Math.max(...results) : null;
  const stdDevVal   = results.length > 0 ? stdDev(results) : null;

  const diffConfig = DIFFICULTIES[difficulty];

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ_ITEMS.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />


      {/* ─── Header ──────────────────────────────────────────────────── */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div className="section-label">{tr("Mouse Tool")}</div>
        <h1 className="tool-title">{tr("Double Click Test")}</h1>
        <p className="tool-subtitle">{tr("Test how fast you can double-click your mouse")}</p>
      </div>

      {/* ─── Difficulty Selector ─────────────────────────────────────── */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: '700' }}>
            {tr("Difficulty — Current threshold:")}{' '}
            <span style={{ color: diffConfig.color }}>{THRESHOLD}{tr("ms")}</span>
          </div>
          <button
            onClick={() => setSoundOn(s => !s)}
            aria-label={soundOn ? 'Mute click sounds' : 'Unmute click sounds'}
            style={{
              padding:      '0.3rem 0.7rem',
              borderRadius: '8px',
              border:       `1.5px solid ${soundOn ? 'var(--neon-cyan)' : 'var(--border)'}`,
              background:   soundOn ? 'rgba(0,245,255,0.1)' : 'var(--bg-card)',
              color:        soundOn ? 'var(--neon-cyan)' : 'var(--text-muted)',
              fontWeight:   '700',
              fontSize:     '0.78rem',
              cursor:       'pointer',
            }}
          >
            {soundOn ? tr("🔊 Sound On") : tr("🔇 Sound Off")}
          </button>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {Object.entries(DIFFICULTIES).map(([key, cfg]) => (
            <button
              key={key}
              onClick={() => setDifficulty(key)}
              style={{
                padding:    '0.45rem 1.1rem',
                borderRadius: '8px',
                border:     `1.5px solid ${difficulty === key ? cfg.color : 'var(--border)'}`,
                background: difficulty === key ? `${cfg.color}18` : 'var(--bg-card)',
                color:      difficulty === key ? cfg.color : 'var(--text-secondary)',
                fontWeight: '700',
                fontSize:   '0.82rem',
                cursor:     'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              {tr(cfg.label)}
            </button>
          ))}
        </div>
      </div>

      {/* ─── Top Stats ───────────────────────────────────────────────── */}
      <div className="double-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { value: lastInterval ? `${lastInterval}ms` : '—', label: 'Last Interval', color: 'var(--neon-cyan)'   },
          { value: avg          ? `${avg}ms`          : '—', label: 'Average',       color: 'var(--neon-green)'  },
          { value: best         ? `${best}ms`         : '—', label: 'Best',          color: 'var(--neon-orange)' },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: '900', color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '0.2rem' }}>{tr(s.label)}</div>
          </div>
        ))}
      </div>

      {/* ─── Click Zone ──────────────────────────────────────────────── */}
      <div
        ref={zoneRef}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        aria-label={tr("Double click test zone")}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handleClick(e as unknown as React.MouseEvent<HTMLDivElement>); }}
        style={{
          position:      'relative',
          overflow:      'hidden',
          width:         '100%',
          minHeight:     '250px',
          background:    'var(--bg-card)',
          border:        `2px solid ${successAnim ? 'var(--neon-cyan)' : 'var(--border)'}`,
          borderRadius:  '16px',
          cursor:        'pointer',
          display:       'flex',
          flexDirection: 'column',
          alignItems:    'center',
          justifyContent:'center',
          gap:           '1rem',
          userSelect:    'none',
          marginBottom:  '1.5rem',
          animation:     successAnim ? 'successPulse 0.7s ease-out' : 'none',
          transition:    'border-color 0.2s ease',
        }}
        onMouseDown={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(0.98)'; }}
        onMouseUp={e =>   { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
      >
        <RippleEffect ripples={ripples} />
        <span style={{ fontSize: '3rem', position: 'relative', zIndex: 1 }}>🖱️</span>
        <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--neon-cyan)', position: 'relative', zIndex: 1 }}>
          {status || tr("Click twice quickly!")}
        </span>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', position: 'relative', zIndex: 1 }}>
          {tr("Double-click within ")}{THRESHOLD}{tr("ms\r\n        ")}</span>
        {lastInterval && (
          <div style={{
            padding:    '0.4rem 1rem',
            borderRadius: '50px',
            background: `${getRating(lastInterval).color}15`,
            border:     `1px solid ${getRating(lastInterval).color}30`,
            color:      getRating(lastInterval).color,
            fontWeight: '700',
            position:   'relative',
            zIndex:     1,
          }}>
            {tr(getRating(lastInterval).label)}
          </div>
        )}
      </div>

      {/* ─── Results ─────────────────────────────────────────────────── */}
      {results.length > 0 && (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden', marginBottom: '1.5rem' }}>
          <div style={{ padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--border)', fontWeight: '700', fontSize: '0.85rem', color: 'var(--neon-cyan)' }}>
            {tr("📊 Results (")}{results.length})
          </div>
          <div style={{ padding: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {results.map((r, i) => (
              <div key={i} style={{
                padding:    '0.3rem 0.75rem',
                borderRadius: '6px',
                background: i === 0 ? 'rgba(0,245,255,0.15)' : 'rgba(255,255,255,0.05)',
                border:     `1px solid ${i === 0 ? 'var(--neon-cyan)' : 'var(--border)'}`,
                fontSize:   '0.8rem',
                fontWeight: '700',
                color:      getRating(r).color,
              }}>
                {r}{tr("ms\r\n              ")}</div>
            ))}
          </div>
        </div>
      )}

      {/* ─── Statistics Panel ────────────────────────────────────────── */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden', marginBottom: '1.5rem' }}>
        <div style={{ padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--border)', fontWeight: '700', fontSize: '0.85rem', color: 'var(--neon-cyan)' }}>
          {tr("📈 Statistics\r\n        ")}</div>
        <div className="double-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.75rem' }}>
          {[
            { label: 'Total Attempts',  value: stats.totalAttempts,                                              color: 'var(--neon-cyan)'    },
            { label: 'Successes',       value: stats.successes,                                                  color: 'var(--neon-green)'   },
            { label: 'Failures',        value: stats.failures,                                                   color: 'var(--neon-red)'     },
            { label: 'Success Rate',    value: stats.totalAttempts ? `${successRate}%` : '—',                    color: 'var(--neon-orange)'  },
            { label: 'Median',          value: medianVal  != null ? `${medianVal}ms`  : '—',                     color: 'var(--neon-cyan)'    },
            { label: 'Slowest',         value: slowest    != null ? `${slowest}ms`    : '—',                     color: 'var(--text-muted)'   },
            { label: 'Std Deviation',   value: stdDevVal  != null && results.length ? `${stdDevVal}ms` : '—',    color: '#a78bfa'             },
            { label: 'Current Streak',  value: stats.currentStreak,                                              color: 'var(--neon-green)'   },
            { label: 'Best Streak',     value: stats.bestStreak,                                                 color: 'var(--neon-orange)'  },
          ].map((s, i) => (
            <div key={s.label} style={{
              padding:      '0.9rem 1rem',
              textAlign:    'center',
              borderBottom: i < 6 ? '1px solid var(--border)' : undefined,
              borderRight:  (i + 1) % 3 !== 0 ? '1px solid var(--border)' : undefined,
            }}>
              <div style={{ fontSize: '1.2rem', fontWeight: '900', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '0.15rem' }}>{tr(s.label)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Reset ───────────────────────────────────────────────────── */}
      <button className="btn btn-secondary" onClick={handleReset}>
        {tr("🔄 Reset\r\n      ")}</button>

        {/* ── MORE TOOLS GRID ── */}
        <section aria-label={tr("More Tools")} style={{ marginBottom: '3.5rem', marginTop: '3.5rem' }}>
          <h2 style={{
            fontWeight: 800, fontSize: '1.5rem', color: '#000000',
            marginBottom: '1.5rem', textAlign: 'center',
            letterSpacing: '-0.3px',
          }}>{tr("More Tools")}</h2>
          <div
            className="cps-games-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
              gap: '1rem',
            }}
          >
            {MORE_TOOLS.map(({ label, href, icon }) => (
              <a
                key={href}
                href={href}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  justifyContent: 'center', gap: '0.6rem',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '14px',
                  padding: '1.2rem 0.5rem',
                  cursor: 'pointer', textDecoration: 'none',
                  color: 'var(--neon-cyan)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(0,245,255,0.07)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,245,255,0.3)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'var(--bg-card)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
              >
                <div style={{
                  width: '56px', height: '56px', borderRadius: '12px',
                  background: 'rgba(255,255,255,0.05)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--neon-cyan)',
                }}>
                  {icon}
                </div>
                <span style={{
                  fontSize: '0.75rem', fontWeight: 700,
                  color: 'var(--text-secondary)', textAlign: 'center', lineHeight: 1.3,
                }}>{label}</span>
              </a>
            ))}
          </div>
        </section>

      {/* ================= SEO ARTICLE SECTION START ================= */}
      <hr style={{ border: 0, borderTop: '1px solid var(--border)', margin: '3rem 0' }} />
      <section style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.75' }}>

        <h2 style={{ fontWeight: '700', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '0' }}>
          {tr("How to Tell If Your Mouse Is Double-Clicking")}
        </h2>
        <p style={{ marginBottom: '1.25rem' }}>
          {tr("Tap the test box 15–20 times at a normal pace — once per click. If the double-click counter jumps on single taps, or if you see intervals under 40 ms when you only pressed once, the microswitch inside that button is bouncing (chattering).")}
        </p>

        <h3 style={{ color: '#000000', fontSize: '1.15rem', fontWeight: '600', marginBottom: '0.75rem', marginTop: '1.75rem' }}>
          {tr("Reading the Interval Times")}
        </h3>
        <ul style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem', listStyleType: 'disc' }}>
          <li style={{ marginBottom: '0.5rem' }}><strong>{tr("Under 40 ms (on a single tap):")}</strong> {tr("Almost always hardware switch chatter from worn or oxidized copper contacts.")}</li>
          <li style={{ marginBottom: '0.5rem' }}><strong>{tr("80 ms – 180 ms:")}</strong> {tr("Normal intentional double-click speed for gaming and desktop shortcuts.")}</li>
          <li style={{ marginBottom: '0.5rem' }}><strong>{tr("Over 250 ms:")}</strong> {tr("Most operating systems treat clicks this far apart as two separate single clicks.")}</li>
        </ul>

        <h3 style={{ color: '#000000', fontSize: '1.15rem', fontWeight: '600', marginBottom: '0.75rem', marginTop: '1.75rem' }}>
          {tr("What You Can Do About Switch Chatter")}
        </h3>
        <p style={{ marginBottom: '2rem' }}>
          {tr("If your mouse software lets you raise the debounce delay (e.g. from 2 ms to 8–10 ms), that can mask mild chatter temporarily. Optical switches don't suffer from this issue because they use a light beam instead of metal contacts, so upgrading or soldering in a fresh switch is the permanent fix.")}
        </p>

        <div style={{ marginTop: '2.5rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#000000', marginBottom: '0.65rem', textTransform: 'uppercase' }}>
            {tr("What Is a Mouse Double Click Test?")}
          </h2>
          <p style={{ color: '#2D3436', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '1rem' }}>
            {tr("A Double Click Test measures the exact millisecond interval between two consecutive mouse clicks and detects whether your mouse microswitch registers unintended phantom clicks. Mechanical switches (such as Omron, Kailh, or Huano) wear down over millions of actuations, causing contact bounce—commonly known as mouse chatter—where a single physical press sends two rapid signals within 10 to 60 milliseconds.")}
          </p>
          <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#000000', marginBottom: '0.5rem' }}>
            {tr("How to Diagnose Switch Chatter vs Intentional Double-Clicking")}
          </h3>
          <ul style={{ color: '#2D3436', fontSize: '0.94rem', lineHeight: 1.7, paddingLeft: '1.25rem', marginBottom: '1rem' }}>
            <li><strong>{tr("Faulty Switch Check:")}</strong> {tr("Select Normal (500 ms) or Hard (300 ms) mode and perform 25 slow, deliberate single clicks spaced 1 second apart. Any interval under 80 ms or any unexpected success indicates switch bounce.")}</li>
            <li><strong>{tr("Speed Benchmark:")}</strong> {tr("Switch to Pro (200 ms) mode and click twice as fast as possible to measure your minimum human double-click interval and consistency.")}</li>
            <li><strong>{tr("Drag-and-Drop Verification:")}</strong> {tr("If your mouse drops highlighted text or closes browser tabs on a single click, your primary switch debounce is likely failing.")}</li>
          </ul>
          <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#000000', marginBottom: '0.5rem' }}>
            {tr("Common Fixes for Accidental Double-Clicks")}
          </h3>
          <p style={{ color: '#2D3436', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: 0 }}>
            {tr("Before replacing your mouse, raise the debounce time in your mouse software (for example, from 2 ms to 8–12 ms), test a different USB port to rule out polling instability, or blow compressed air gently under the button shell to clear static and dust. If you want to test sustained clicking speed instead, try our CPS Test or Mouse Accuracy Test.")}
          </p>
        </div>

        <section aria-label={tr("Frequently Asked Questions")} style={{ marginBottom: '3rem', marginTop: '2.5rem' }}>
          <h2 style={{
            fontWeight: 900, fontSize: '1.75rem', color: '#000000',
            marginTop: 0, marginBottom: '1.5rem',
            borderBottom: '3px solid #000000', paddingBottom: '0.75rem',
            display: 'flex', alignItems: 'center', gap: '10px',
            textTransform: 'uppercase', fontFamily: "'Public Sans', 'Barlow Condensed', sans-serif",
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" 
    strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--neon-cyan, #00f5ff)', flexShrink: 0 }} 
    aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            {tr("Frequently Asked Questions\r\n          ")}</h2>
    
          <div role="list" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {FAQ_ITEMS.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  role="listitem"
                  style={{
                    border: `1px solid ${isOpen ? 'rgba(0,245,255,0.4)' : '#1f2937'}`,
                    borderRadius: '10px',
                    overflow: 'hidden',
                    transition: 'border-color 0.2s',
                  }}
                >
                  <button
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    id={`faq-question-${i}`}
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      background: isOpen ? 'rgba(0,245,255,0.05)' : 'transparent',
                      border: 'none',
                      padding: '14px 18px',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      color: '#000000',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                    }}
                  >
                    <span>{tr(faq.q)}</span>
                    {isOpen ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan, #00f5ff)" 
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }} aria-hidden="true">
                        <polyline points="18 15 12 9 6 15" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" 
    strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }} aria-hidden="true">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    )}
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-answer-${i}`}
                      role="region"
                      aria-labelledby={`faq-question-${i}`}
                      style={{ padding: '0 18px 16px', backgroundColor: 'rgba(0,245,255,0.03)' }}
                    >
                      <p style={{ color: '#2D3436', fontSize: '0.95rem', lineHeight: '1.7', margin: 0 }}>
                        {tr(faq.a)}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

      </section>
      {/* ================= SEO ARTICLE SECTION END ================= */}
    </div>
  );
}

