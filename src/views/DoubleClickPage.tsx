"use client";

import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/DoubleClickPage.json';
import { useState, useRef, useEffect, useCallback } from 'react';

// ─── More Tools ───────────────────────────────────────────────────────────────
interface ToolLink { label: string; href: string; icon: React.ReactNode; }

const MORE_TOOLS: ToolLink[] = [
  { label: 'CPS Test', href: '/cps-test', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M12 2a7 7 0 0 1 7 7v6a7 7 0 0 1-14 0V9a7 7 0 0 1 7-7z"/><line x1="12" y1="6" x2="12" y2="10"/><circle cx="12" cy="14" r="1" fill="currentColor"/></svg> },
  { label: 'Spacebar Counter', href: '/spacebar', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="15" x2="18" y2="15"/></svg> },
  { label: 'Aim Trainer', href: '/aim-trainer', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg> },
  { label: 'Typing Test', href: '/typing-test', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M8 15h8M7 11h2m3 0h2m3 0h-1"/></svg> },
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
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fixedaim.com/' },
              { '@type': 'ListItem', position: 2, name: 'Mouse', item: 'https://fixedaim.com/mouse' },
              { '@type': 'ListItem', position: 3, name: 'Double Click Test', item: 'https://fixedaim.com/double-click' },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Mouse Double Click Test - Detect Switch Chatter',
            operatingSystem: 'Any',
            applicationCategory: 'UtilityApplication',
            url: 'https://fixedaim.com/double-click',
            description: 'Test your mouse switches for accidental double-clicking defects. Detect faulty microswitches in real time and verify debounce timings with live diagnostics.',
          }),
        }}
      />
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
          {tr("What is a Double Click Test and Why is it Crucial?\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          A <strong>{tr("Double Click Test")}</strong> {tr("is a specialized speed and hardware benchmarking utility used to measure the precise millisecond (ms) response delay between two consecutive mouse presses. OS operating systems and video games rely on this preset threshold to register context menus or inventory selections. Testing your speed ensures your mouse switches operate at maximum efficiency.\r\n        ")}</p>

        <h3 style={{ color: '#000000', fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.75rem', marginTop: '2rem' }}>
          {tr("How the Double Click Speed Ranking Scale Works\r\n        ")}</h3>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("Human reflex and hardware delay combine to form your final score. Understanding your speed metric allows you to optimize operating system options or gauge gaming reflexes:\r\n        ")}</p>
        <ul style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem', listStyleType: 'disc' }}>
          <li style={{ marginBottom: '0.6rem' }}><strong style={{ color: 'var(--neon-red)' }}>{tr("⚡ Lightning (&lt; 80ms):")}</strong> {tr("Elite reflex speed. Often achieved by competitive gamers using high-performance optical switches with minimal de-bounce delay.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong style={{ color: 'var(--neon-orange)' }}>{tr("🚀 Fast (80ms - 150ms):")}</strong> {tr("Excellent mechanical performance. Perfect for snappy productivity mapping and rapid execution queues.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong style={{ color: 'var(--neon-green)' }}>{tr("✅ Normal (150ms - 250ms):")}</strong> {tr("The global human average benchmark. Ideal for everyday web browsing and standard application usage.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong style={{ color: 'var(--text-muted)' }}>{tr("🐢 Slow (&gt; 250ms):")}</strong> {tr("Might cause software applications to misinterpret double-clicks as two separate individual actions.")}</li>
        </ul>

        <h3 style={{ color: '#000000', fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.75rem', marginTop: '2rem' }}>
          {tr("Diagnosing Mouse Double-Clicking Hardware Issues\r\n        ")}</h3>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("Are you registering unexpected double clicks when pressing your mouse button only once? This web tester serves as an excellent diagnostic tool for mouse degradation. Over time, traditional copper ")}<a href="https://en.wikipedia.org/wiki/Microswitch" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--neon-cyan)', textDecoration: 'none', fontWeight: '500' }}>{tr("mechanical leaf-spring switches ")}<svg xmlns="http://www.w3.org/2000/svg" width="0.9em" height="0.9em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: 'text-bottom', marginLeft: '0.1rem', marginBottom: '0.1rem'}}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a> {tr("(like Omron switches) oxidize or lose structural tension, causing a phenomenon called ")}<em>{tr("switch chatter")}</em>{tr(". If you record abnormally low intervals like ")}<strong>{tr("5ms to 30ms")}</strong> {tr("without meaning to click twice, your peripheral is likely experiencing hardware malfunction or requires an adjusted de-bounce filter.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("How to Use the Double Click Test\r\n        ")}</h2>
        <ol style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>{tr("Select your preferred ")}<strong>{tr("difficulty level")}</strong> {tr("(Easy, Normal, Hard, or Pro) to set the click threshold.")}</li>
          <li style={{ marginBottom: '0.5rem' }}>{tr("Click the large zone once — the status changes to prompt a second click, and a short arming tone confirms the first press was registered.")}</li>
          <li style={{ marginBottom: '0.5rem' }}>{tr("Click again as quickly as possible within the threshold window.")}</li>
          <li style={{ marginBottom: '0.5rem' }}>{tr("Your millisecond interval is recorded and added to the results panel, accompanied by a rising success chime.")}</li>
          <li style={{ marginBottom: '0.5rem' }}>{tr("Repeat to build statistics and track your average, median, and standard deviation.")}</li>
          <li style={{ marginBottom: '0.5rem' }}>{tr("Press ")}<strong>{tr("Reset")}</strong> {tr("to clear all data and start a fresh session.")}</li>
        </ol>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Audio Feedback: How the Sound Cues Work\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("This tool now includes built-in audio feedback generated live in your browser using the Web Audio API — no sound files are downloaded, so there is zero added page weight. A short, low ")}<strong>{tr("arming tick")}</strong> {tr("plays the instant your first click registers, letting you know the timer has started without needing to glance at the status text. If your second click lands inside the threshold, a bright ")}<strong>{tr("rising chime")}</strong> {tr("confirms a successful double-click. If you miss the window, a low descending ")}<strong>{tr("buzz")}</strong> {tr("tells you the attempt failed. All three cues are generated with oscillators rather than audio files, so they load instantly and work offline. A dedicated ")}<strong>{tr("Sound On / Sound Off")}</strong> {tr("toggle sits above the difficulty selector if you would rather test in silence — useful in shared offices, libraries, or late-night sessions.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Why Audio Feedback Improves Double-Click Testing\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("Relying purely on vision to judge timing introduces a small perceptual delay, since your brain has to process the on-screen text change before you react. Sound is processed by the auditory cortex slightly faster than visual text is parsed for meaning, which means audio cues can make the rhythm of clicking feel tighter and more responsive. Many rhythm-based games and typing trainers use the same principle: pairing an action with an immediate, distinct tone reinforces muscle memory faster than silent visual feedback alone. For double-click training specifically, hearing the arming tick helps you internalize the exact moment the timer starts, which over repeated sessions can shave a few milliseconds off your average interval simply through better timing awareness.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Why Double Click Speed Matters\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("Your double-click speed affects far more than just opening folders. In competitive gaming, a fast and reliable double-click can trigger combo attacks, inventory swaps, or ability activations ahead of opponents. In productivity workflows, quick double-clicking accelerates text selection, file launching, and spreadsheet navigation. Understanding your baseline speed lets you tune OS settings, compare hardware, and identify degradation before it impacts performance.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Best Double Click Speed for Gaming\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("Competitive gamers — especially those playing Minecraft PvP, shooters, or real-time strategy games — aim for double-click intervals of ")}<strong>{tr("80–150 ms")}</strong>{tr(". This range is fast enough to outmaneuver opponents while remaining reliable and unlikely to be misinterpreted as a single click. Elite players using optical-switch gaming mice routinely achieve sub-80 ms intervals. If you are a casual gamer, 150–250 ms is perfectly adequate for most titles.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Double Click Test vs CPS Test\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          A <strong>{tr("CPS (Clicks Per Second) Test")}</strong> {tr("measures the total number of individual clicks you can produce within a set time window, typically 5 or 10 seconds. A ")}<strong>{tr("Double Click Test")}</strong> {tr("measures only the precise gap between two consecutive intentional clicks. CPS is a stamina and rhythm metric; double-click speed is a reflex and hardware precision metric. Both are valuable, but they test different skills. High CPS does not guarantee a fast double-click, and a fast double-click does not guarantee high CPS.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Double Click Test vs Drag Click Test\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          <strong>{tr("Drag clicking")}</strong> {tr("is a technique where a user drags their finger across the mouse button surface, using friction to generate rapid electrical signals and artificially inflate CPS scores — sometimes exceeding 30–50 CPS. The ")}<strong>{tr("Double Click Test")}</strong>{tr(", by contrast, requires intentional, discrete presses and accurately reflects real-world click behavior. Drag clicking can damage mouse switches faster and is prohibited on many gaming servers for fairness reasons.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Common Mouse Double Click Problems\r\n        ")}</h2>
        <ul style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem', listStyleType: 'disc' }}>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Phantom double-clicks:")}</strong> {tr("Mouse registers two clicks when only one press is made. Caused by switch chatter.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Missed double-clicks:")}</strong> {tr("Two quick presses register as single clicks. Usually due to OS threshold set too low or switch being too stiff.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Inconsistent results:")}</strong> {tr("Wide variance in recorded intervals. May indicate dirty switch contacts or USB polling issues.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Delayed registration:")}</strong> {tr("Noticeable lag between click and response. Suggests a driver issue or high system CPU load.")}</li>
        </ul>

        {/* ================= YOUTUBE VIDEO EMBED ================= */}
        <div style={{
          margin: '2.5rem 0',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '16px',
          padding: '1.25rem',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#000000', fontSize: '1.15rem', fontWeight: '600', marginBottom: '1rem' }}>
            {tr("📹 Watch: Double Click Test & Mouse Switch Guide\r\n          ")}</h3>
          <div style={{
            position: 'relative',
            paddingBottom: '56.25%',
            height: 0,
            overflow: 'hidden',
            borderRadius: '12px',
            maxWidth: '100%',
          }}>
            <iframe
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 0,
                borderRadius: '12px'
              }}
              src="https://www.youtube.com/embed/LucSXI6nl8A?si=Gw8kl0Pil8Tlubhu"
              title={tr("YouTube video player")}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("How to Fix a Mouse That Double Clicks\r\n        ")}</h2>
        <ol style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem' }}>
          <li style={{ marginBottom: '0.5rem' }}><strong>{tr("Increase OS debounce threshold")}</strong> {tr("— raise the double-click speed slider to a slower setting so the OS ignores rapid re-activations.")}</li>
          <li style={{ marginBottom: '0.5rem' }}><strong>{tr("Use peripheral software")}</strong> {tr("— tools like Logitech G Hub or Razer Synapse offer a debounce filter setting in milliseconds.")}</li>
          <li style={{ marginBottom: '0.5rem' }}><strong>{tr("Clean the switch")}</strong> {tr("— apply isopropyl alcohol (90%+) to the switch and click rapidly to flush debris.")}</li>
          <li style={{ marginBottom: '0.5rem' }}><strong>{tr("Replace the switch")}</strong> {tr("— Omron D2FC-F-7N switches cost under $2 and are solderable by anyone with basic skills.")}</li>
          <li style={{ marginBottom: '0.5rem' }}><strong>{tr("Update firmware/drivers")}</strong> {tr("— manufacturers occasionally patch switch chatter bugs via driver updates.")}</li>
        </ol>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Windows Double Click Speed Settings\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("On Windows 10 and 11, navigate to ")}<strong>{tr("Control Panel → Hardware and Sound → Mouse → Buttons tab")}</strong>{tr(". The ")}<em>{tr("Double-click speed")}</em> {tr("slider adjusts the time window from approximately 200 ms (Fast) to 900 ms (Slow). Moving the slider left increases the threshold, making it easier to register double-clicks. For gaming, a medium-to-fast setting (~400–500 ms) provides the best balance of responsiveness and accuracy.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("macOS Double Click Speed Settings\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("On macOS Ventura and later, go to ")}<strong>{tr("System Settings → Accessibility → Pointer Control")}</strong>{tr(". The ")}<em>{tr("Double-click speed")}</em> {tr("slider lets you increase or decrease the recognition window. Earlier macOS versions use ")}<strong>{tr("System Preferences → Accessibility → Mouse &amp; Trackpad → Double-click speed")}</strong>{tr(". The default value is approximately 500 ms.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Linux Double Click Settings\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("Linux users can configure double-click speed via the desktop environment or terminal. On ")}<strong>{tr("GNOME")}</strong>{tr(", run: ")}<code>gsettings set org.gnome.desktop.peripherals.mouse double-click 400</code> {tr("(value in ms). On ")}<strong>{tr("KDE Plasma")}</strong>{tr(", go to System Settings → Input Devices → Mouse → Advanced. For ")}<strong>X11</strong>{tr(", use ")}<code>xset m</code> {tr("or edit ")}<code>/etc/X11/xorg.conf</code>.
        </p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Mechanical vs Optical Mouse Switches\r\n        ")}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          {[
            { title: '⚙️ Mechanical Switches', points: ['Physical metal contacts', 'Susceptible to oxidation and chatter', 'Rated 20–50M clicks (Omron)', 'Lower cost', 'Tactile feedback'] },
            { title: '💡 Optical Switches',    points: ['Light-beam actuation', 'Zero bounce — no chatter', 'Rated 100M+ clicks', 'Higher upfront cost', 'Consistent every time'] },
          ].map(col => (
            <div key={col.title} style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '10px', padding: '1rem', border: '1px solid var(--border)' }}>
              <div style={{ fontWeight: '700', color: '#000000', marginBottom: '0.5rem' }}>{tr(col.title)}</div>
              <ul style={{ paddingLeft: '1rem', margin: 0, listStyleType: 'disc' }}>
                {col.points.map(p => <li key={p} style={{ marginBottom: '0.3rem', fontSize: '0.85rem' }}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Gaming Mouse Recommendations\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("For the fastest and most consistent double-click performance, look for mice featuring optical switches such as the ")}<strong>{tr("Razer HyperSpeed Optical")}</strong>, <strong>{tr("SteelSeries OmniPoint")}</strong>{tr(", or ")}<strong>{tr("Logitech HERO")}</strong> {tr("sensor models. Popular competitive choices include the Logitech G Pro X Superlight 2, Razer DeathAdder V3, and Zowie EC series. Ensure your mouse has a ")}<a href="https://en.wikipedia.org/wiki/Polling_(computer_science)" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--neon-cyan)', textDecoration: 'none', fontWeight: '500' }}>{tr("polling rate ")}<svg xmlns="http://www.w3.org/2000/svg" width="0.9em" height="0.9em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: 'text-bottom', marginLeft: '0.1rem', marginBottom: '0.1rem'}}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a> {tr("of at least 500 Hz (1000 Hz preferred) and a configurable debounce time below 4 ms.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Tips to Improve Double Click Speed\r\n        ")}</h2>
        <ul style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem', listStyleType: 'disc' }}>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Practice daily:")}</strong> {tr("Use this tool for 5-minute sessions to build muscle memory for quick repeated presses.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Relax your hand:")}</strong> {tr("Tension slows you down. Keep your wrist loose and let your fingertip do the work.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Use your fingertip, not the pad:")}</strong> {tr("The tip of your index finger has faster nerve response than the flat pad.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Upgrade your switch:")}</strong> {tr("Optical switches eliminate bounce delay, shaving off 5–15 ms of effective debounce time.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Adjust difficulty progressively:")}</strong> {tr("Start on Easy (600 ms), then move to Normal, Hard, and finally Pro (250 ms) as you improve.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Train with sound on:")}</strong> {tr("Let the arming tick anchor your sense of rhythm before you rely purely on visual feedback.")}</li>
        </ul>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Double-Click Speed by Age Group\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("Reaction speed and fine motor coordination generally peak in the late teens to mid-20s and decline gradually afterward. Studies on general reflex timing suggest younger adults average tighter double-click intervals, often in the 180–240 ms range, while adults over 50 commonly average 250–320 ms. This is a broad trend, not a rule — regular practice, ")}<a href="https://en.wikipedia.org/wiki/Ergonomics" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--neon-cyan)', textDecoration: 'none', fontWeight: '500' }}>{tr("ergonomic mouse grip ")}<svg xmlns="http://www.w3.org/2000/svg" width="0.9em" height="0.9em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: 'text-bottom', marginLeft: '0.1rem', marginBottom: '0.1rem'}}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a>{tr(", and quality hardware can offset much of the age-related slowdown, and many older users who click frequently for work stay well within the Normal range. If you are teaching a parent or grandparent to use a computer, using the Easy difficulty setting (600 ms) first can build confidence before increasing the challenge, and gradually stepping up to Normal once several sessions in a row feel comfortable.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Double-Click Test for Accessibility Needs\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("For users with motor impairments, tremors, or arthritis, double-clicking can be one of the more physically demanding interface actions. Most operating systems allow the double-click threshold to be extended well beyond the 500 ms default specifically to accommodate this. Using this tool on the Easy setting (600 ms) can help verify whether an extended OS threshold is actually being applied correctly, and can serve as a simple diagnostic before adjusting system-wide accessibility settings. Sound cues are especially useful here, since they confirm a click registered without requiring the user to track fast-changing on-screen text.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Double-Click Speed: Mouse vs Trackpad vs Touchscreen\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("Input method has a measurable effect on double-click consistency. A dedicated mouse with a mechanical or optical switch typically produces the tightest, most repeatable intervals because the electrical signal path is short and direct. Laptop trackpads rely on capacitive touch sensing and firmware-level tap debouncing, which tends to add a small amount of latency and variance. Touchscreens on phones and tablets apply their own gesture-recognition layers — often around 300 ms — specifically to distinguish a double-tap from two accidental single taps, which can make raw touchscreen results appear slower even when the user's reflexes are fast.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Using This Tool to Benchmark New Hardware\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("Before a retail return window closes, it is worth stress-testing a newly purchased mouse. Run several dozen double-clicks across all four difficulty levels and watch the Standard Deviation stat in the Statistics panel — a healthy, well-manufactured switch should produce a fairly tight spread of results. A wide standard deviation, or occasional suspiciously low intervals under 20 ms that you did not intend, can indicate a manufacturing defect or an early sign of switch chatter, both of which are valid reasons to request an exchange.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Esports and Competitive Benchmarking Standards\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("While there is no single official governing body certifying double-click speed the way there is for typing tests, many esports organizations and hardware manufacturers publish informal benchmarks for their sponsored athletes. Competitive click-intensive titles have driven demand for input devices with sub-1ms polling response and near-zero debounce delay, which is why optical switches have become the de facto standard in high-end gaming mice over the past several years. Community leaderboards on gaming forums have documented verified double-clicks as fast as 20–40 ms using specialized capture equipment, though such results sit well outside what casual play requires.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Quick Troubleshooting Reference\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("Use this quick-reference table to match a symptom you notice while testing to the most likely underlying cause and fix:\r\n        ")}</p>
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ background: 'rgba(0,245,255,0.08)' }}>
                <th style={{ padding: '0.6rem', textAlign: 'left', border: '1px solid var(--border)', color: '#000000' }}>{tr("Symptom")}</th>
                <th style={{ padding: '0.6rem', textAlign: 'left', border: '1px solid var(--border)', color: '#000000' }}>{tr("Likely Cause")}</th>
                <th style={{ padding: '0.6rem', textAlign: 'left', border: '1px solid var(--border)', color: '#000000' }}>{tr("Recommended Fix")}</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Intervals under 20ms you did not intend', 'Switch chatter', 'Clean or replace the switch'],
                ['Consistent results but all above 300ms', 'OS threshold set too fast', 'Increase double-click speed setting'],
                ['High standard deviation across attempts', 'Fatigue or inconsistent grip', 'Rest hand, retest in shorter sessions'],
                ['Sound not playing on click', 'Browser audio permissions or tab muted', 'Check Sound toggle and browser tab audio settings'],
                ['Results feel delayed vs actual click', 'High system load or low polling rate', 'Close background apps, raise polling rate'],
              ].map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} style={{ padding: '0.6rem', border: '1px solid var(--border)' }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("History of the Double Click\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("The double-click was introduced by ")}<strong>{tr("Larry Tesler")}</strong> {tr("and colleagues at Xerox PARC in the late 1970s as part of the ")}<a href="https://en.wikipedia.org/wiki/Graphical_user_interface" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--neon-cyan)', textDecoration: 'none', fontWeight: '500' }}>{tr("graphical user interface paradigm ")}<svg xmlns="http://www.w3.org/2000/svg" width="0.9em" height="0.9em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: 'text-bottom', marginLeft: '0.1rem', marginBottom: '0.1rem'}}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a>{tr(". When Apple's Lisa and Macintosh computers popularized the GUI in the early 1980s, double-clicking became the standard method for opening files and launching applications. Microsoft adopted the convention in Windows 1.0 (1985). Today, despite touchscreens reducing its prevalence, the double-click remains a fundamental desktop interaction pattern used by billions daily.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Browser Compatibility\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("This Double Click Test uses the ")}<code>performance.now()</code> {tr("Web API for high-resolution timing and the ")}<code>Web Audio API</code> {tr("for sound feedback, both supported in all modern browsers: ")}<strong>{tr("Chrome 24+, Firefox 15+, Safari 8+, Edge 12+, and Opera 15+")}</strong>{tr(". No plugins or downloads are required. JavaScript must be enabled. If your browser blocks audio autoplay, the very first click on the page unlocks the audio context, after which all subsequent tones play normally.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Mobile Device Support\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("The test zone responds to touch events on iOS and Android devices. Be aware that mobile OS frameworks apply their own touch debounce and gesture recognition layers (typically 300 ms for distinguishing single from double taps), which may alter raw measurements. Sound cues work the same way on mobile as on desktop once the page has registered an initial tap. For the most accurate results, use a physical mouse on a desktop or laptop computer.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Privacy Statement\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("This tool operates entirely within your browser using client-side JavaScript, including all sound generation. ")}<strong>{tr("No click data, timing results, audio settings, or personal information is collected, stored, or transmitted to any server.")}</strong> {tr("All statistics exist only in your browser memory and are cleared when you reset the tool or close the tab. We do not use cookies for this tool.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Accuracy Disclaimer\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("While ")}<code>performance.now()</code> {tr("provides sub-millisecond resolution, real-world accuracy is influenced by browser event loop scheduling (typically ±1–4 ms), system CPU load, background processes, and browser throttling in inactive tabs. Audio playback timing is independent of the recorded interval and does not affect measurement accuracy. Results are highly accurate under normal conditions but should not be used for scientific or medical purposes.\r\n        ")}</p>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Glossary of Double-Click Terminology\r\n        ")}</h2>
        <p style={{ marginBottom: '1rem' }}>
          {tr("The following terms come up frequently when discussing click testing, mouse hardware, and input latency. Use this glossary as a quick reference while reading the rest of this guide or comparing peripherals:\r\n        ")}</p>
        <ul style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem', listStyleType: 'disc' }}>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Debounce:")}</strong> {tr("A software or firmware delay inserted after a click to prevent a single physical press from being read as multiple electrical signals.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Polling rate:")}</strong> {tr("How often a mouse reports its state to the computer, measured in Hz. Higher polling rates reduce the delay between a physical click and the signal reaching your PC.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Actuation force:")}</strong> {tr("The amount of physical pressure required to trigger a switch. Lighter actuation generally allows for faster repeated clicking.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Latency:")}</strong> {tr("The total ")}<a href="https://en.wikipedia.org/wiki/Input_lag" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--neon-cyan)', textDecoration: 'none', fontWeight: '500' }}>{tr("input latency ")}<svg xmlns="http://www.w3.org/2000/svg" width="0.9em" height="0.9em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign: 'text-bottom', marginLeft: '0.1rem', marginBottom: '0.1rem'}}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a> {tr("between a physical action and its effect appearing on screen, combining hardware, USB transmission, and software processing time.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Threshold:")}</strong> {tr("The maximum interval, in milliseconds, that the operating system or this test will accept between two clicks for them to count as a double-click.")}</li>
          <li style={{ marginBottom: '0.6rem' }}><strong>{tr("Standard deviation:")}</strong> {tr("A statistical measure of how spread out your recorded intervals are; a lower value means more consistent timing between attempts.")}</li>
        </ul>

        <h2 style={{ fontWeight: '700', fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--neon-cyan)', marginTop: '2.5rem' }}>
          {tr("Final Thoughts: Making the Most of Your Double-Click Test Results\r\n        ")}</h2>
        <p style={{ marginBottom: '1.5rem' }}>
          {tr("A single double-click score is only a snapshot. The real value of this tool comes from testing repeatedly over time — before and after cleaning a switch, before and after upgrading to an optical-switch mouse, or simply across a few days to see how consistent your natural reflex timing really is. Pay closer attention to your standard deviation and success rate than to any single best result: a low best time paired with a high failure rate usually means you got lucky once rather than developed genuine consistency. Combine the sound feedback with the visual stats, work your way up through the difficulty levels gradually, and use the troubleshooting table above the moment you notice anything unusual in your numbers. Whether you are diagnosing a flaky switch, tuning your operating system's threshold, or simply curious how your reflexes compare to the global average, this tool gives you a fast, private, and completely free way to find out. Bookmark this page and revisit it every few weeks — small, gradual improvements in your average interval are far more meaningful than chasing a single lucky lightning-fast click, and tracking that trend over time is the best way to know whether your hardware, technique, or both are actually getting better.\r\n        ")}</p>

        {/* ── Expanded FAQ ─────────────────────────────────────────────── */}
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

