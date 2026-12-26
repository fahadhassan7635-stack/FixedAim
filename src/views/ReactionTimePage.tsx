"use client";

import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/ReactionTimePage.json';
import { useState, useRef, useCallback, useEffect } from 'react';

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

// ============================================================
// TYPES
// ============================================================
type Phase = 'idle' | 'waiting' | 'ready' | 'clicked' | 'early';

// ============================================================
// FAQ DATA
// ============================================================
const FAQ_DATA = [
  { q: 'What is a reaction time test?', a: 'A reaction time test measures how quickly you respond to a visual, auditory, or tactile stimulus. In this online version, you click as fast as possible the moment the screen turns green. The elapsed time between the color change and your click—measured in milliseconds—is your reaction time.' },
  { q: 'What is the average human reaction time?', a: 'The average human visual reaction time is approximately 250 milliseconds (ms). This figure varies widely based on age, fitness, mental alertness, sleep quality, and prior experience with reflex-based activities. Trained athletes and competitive gamers often reach 150–200ms consistently.' },
  { q: 'What is considered a good reaction time for gaming?', a: 'In competitive FPS gaming, a reaction time under 200ms is considered excellent. Semi-professional and serious casual players typically score between 200ms and 250ms. Anything below 250ms puts you in the top tier of most online games where split-second decisions determine match outcomes.' },
  { q: 'Can reaction time be improved with practice?', a: 'Yes, absolutely. Consistent practice through reaction time tests, aim trainers, and fast-paced games rewires your neural pathways over time, helping your brain respond to stimuli faster. Improvements are particularly noticeable in the first few weeks of regular training, with gains becoming more gradual after that.' },
  { q: 'Does age affect reaction time?', a: 'Yes, reaction time typically peaks in early adulthood (around ages 18–24) and gradually slows as we age. However, regular mental and physical activity can significantly offset age-related decline. Many experienced gamers in their 30s maintain competitive reaction speeds due to years of deliberate practice.' },
  { q: 'How does sleep affect reaction time?', a: 'Sleep deprivation is one of the most significant and immediate factors degrading reaction speed. Even a single night of fewer than 6 hours of sleep can increase reaction time by 50ms or more—equivalent to the difference between a professional gamer and an average player. Always test and train when well-rested.' },
  { q: 'Does caffeine improve reaction speed?', a: 'Moderate caffeine intake (1–2 cups of coffee) can temporarily sharpen alertness and reduce reaction time by approximately 10–30ms for most individuals. However, excessive caffeine can cause jitteriness and muscle tremors, which may actually worsen precision and increase false starts.' },
  { q: 'How does monitor refresh rate affect reaction time tests?', a: "Monitor refresh rate directly impacts how quickly a new frame is displayed on screen. At 60Hz, a new image appears roughly every 16.6ms. At 144Hz, it's every 6.9ms, and at 240Hz, every 4.2ms. This means higher refresh rate monitors can display the green stimulus sooner, giving you a real-time advantage in both testing and gaming." },
  { q: 'What is input lag and how does it affect my score?', a: 'Input lag is the delay between a physical action (like clicking a mouse button) and the system registering that action. High-quality gaming mice and wired connections typically exhibit less than 1ms of input lag, while wireless budget peripherals may lag by 5–20ms. Reducing input lag ensures your measured reaction time is closer to your true neurological speed.' },
  { q: 'What is the fastest human reaction time ever recorded?', a: 'The fastest reliably recorded human reaction times in controlled laboratory settings are around 100–120ms, typically achieved by elite sprinters responding to starting gun blasts. For visual stimuli specifically, consistent sub-150ms reactions are exceptionally rare and often indicate anticipation rather than pure reaction.' },
  { q: 'Is there a difference between visual and auditory reaction time?', a: "Yes. Auditory (sound-based) reaction times are typically 20–50ms faster than visual reaction times. This is because sound signals take a shorter neural pathway to the brain's motor cortex compared to visual signals. This is why starting pistols are used in athletics rather than visual flags." },
  { q: 'How do professional FPS gamers train their reflexes?', a: "Professional FPS players use dedicated aim trainers like Aim Lab and KovaaK's, play deathmatch modes for live practice, maintain consistent sleep schedules, optimize their hardware for minimum latency, and perform cognitive exercises to sharpen mental focus. Many also engage in physical exercise, which has been shown to improve neural processing speed." },
  { q: 'Can stress or anxiety affect reaction time?', a: 'Moderate stress can temporarily sharpen alertness through adrenaline release, potentially improving reaction time in short bursts—this is the fight-or-flight response. However, chronic stress, anxiety disorders, or high-pressure situations that cause panic typically degrade fine motor control and increase reaction times.' },
  { q: 'Does keyboard vs mouse input affect reaction time testing?', a: 'In this particular test, mouse clicks are used. Mouse click latency varies by device, with high-end gaming mice registering clicks in under 1ms. Mechanical keyboards typically register keystrokes in 1–3ms, while membrane keyboards may add 5–10ms. For competitive gaming, both input types are viable when quality equipment is used.' },
  { q: 'Why does my reaction time vary so much between rounds?', a: 'Reaction time variability is completely normal and is influenced by micro-fluctuations in attention, anticipation, muscle readiness, and cognitive load. In fact, high variability itself can indicate inconsistent focus or fatigue. Aiming for consistent scores across rounds is as valuable a goal as achieving a single low score.' },
  { q: 'What is a "false start" in reaction time testing?', a: 'A false start (shown as "Too Early" in this test) occurs when you click before the green stimulus appears. This means you were anticipating rather than reacting, which inflates your perceived speed. Our test penalizes false starts and requires you to retry the round, ensuring your results reflect true reaction ability.' },
  { q: 'Does physical fitness affect reaction time?', a: 'Research consistently shows a positive correlation between cardiovascular fitness and reaction speed. Aerobic exercise increases cerebral blood flow and promotes neuroplasticity, which can meaningfully improve how quickly your brain processes and responds to stimuli. Even moderate regular exercise like walking or cycling shows measurable reaction time benefits.' },
  { q: 'Is this reaction time test accurate enough for scientific research?', a: 'Online browser-based reaction time tests have some inherent measurement variance due to JavaScript timer resolution, browser rendering pipelines, and hardware variability. They are suitable for personal benchmarking and tracking relative improvement, but laboratory-grade equipment with precise timing hardware would be required for peer-reviewed scientific research.' },
  { q: 'Can mobile phones be used for reaction time testing?', a: 'Yes, this test is mobile compatible. However, touchscreen displays typically have 20–70ms more input latency compared to wired mouse clicks on desktop computers. Mobile results tend to run slightly higher than desktop results for the same user, so keep device type consistent when tracking progress.' },
  { q: 'How often should I train to improve my reaction time?', a: 'For meaningful improvement, aim for 3–5 focused practice sessions per week, each lasting 15–30 minutes. Overtraining without rest can cause diminishing returns and mental fatigue. Rest days allow your neural pathways to consolidate gains, similar to how muscles recover and strengthen after physical workouts.' },
  { q: 'Do professional athletes have faster reaction times than gamers?', a: 'It depends on the discipline. Sprinters, boxers, and tennis players develop extremely fast reflex systems tied to specific physical patterns. Top esports players, especially in FPS titles, exhibit reaction times that rival or sometimes exceed traditional athletes in visual-motor tasks. The two groups develop complementary but distinct types of reaction speed.' },
  { q: 'What foods or supplements can help improve reaction time?', a: 'Beyond caffeine, omega-3 fatty acids (found in fish oil) support neural health and cognitive function. Magnesium plays a role in neuromuscular signaling, and B vitamins support overall brain health. Proper hydration is also critical—even mild dehydration of 2% body weight has been shown to increase reaction times measurably.' },
  { q: 'Does the 5-round format make the test more accurate?', a: 'Yes. A single reaction time measurement has high variance due to momentary distractions, anticipation, and muscle readiness. Taking the average of 5 rounds produces a far more representative and stable benchmark score. The test also tracks your best round, helping you identify your ceiling performance under optimal focus.' },
];

// ============================================================
// SEO HEAD COMPONENT
// ============================================================


// ============================================================
// WEB AUDIO SOUND ENGINE
// ============================================================
function useSoundEngine() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback(() => {
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const playTone = useCallback((
    frequency: number,
    type: OscillatorType,
    duration: number,
    volume: number,
    fadeOut = true,
    startFreq?: number,
  ) => {
    if (!soundEnabled) return;
    try {
      const ctx = getCtx();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      oscillator.type = type;
      const now = ctx.currentTime;
      if (startFreq !== undefined) {
        oscillator.frequency.setValueAtTime(startFreq, now);
        oscillator.frequency.linearRampToValueAtTime(frequency, now + duration * 0.5);
      } else {
        oscillator.frequency.setValueAtTime(frequency, now);
      }
      gainNode.gain.setValueAtTime(volume, now);
      if (fadeOut) {
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);
      }
      oscillator.start(now);
      oscillator.stop(now + duration);
    } catch {
      // silent fail
    }
  }, [soundEnabled, getCtx]);

  const playReady = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const ctx = getCtx();
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        gain.gain.setValueAtTime(0, now + i * 0.07);
        gain.gain.linearRampToValueAtTime(0.3, now + i * 0.07 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.2);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.25);
      });
    } catch { /* noop */ }
  }, [soundEnabled, getCtx]);

  const playSuccess = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const ctx = getCtx();
      const now = ctx.currentTime;
      [440, 554.37, 659.25, 880].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0, now + i * 0.06);
        gain.gain.linearRampToValueAtTime(0.25, now + i * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.3);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.35);
      });
    } catch { /* noop */ }
  }, [soundEnabled, getCtx]);

  const playEarly = useCallback(() => {
    playTone(200, 'sawtooth', 0.35, 0.2, true, 400);
  }, [playTone]);

  const playReset = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const ctx = getCtx();
      const now = ctx.currentTime;
      [600, 400].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.1);
        gain.gain.setValueAtTime(0.15, now + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.15);
        osc.start(now + i * 0.1);
        osc.stop(now + i * 0.1 + 0.18);
      });
    } catch { /* noop */ }
  }, [soundEnabled, getCtx]);

  const playWaiting = useCallback(() => {
    playTone(180, 'sine', 0.12, 0.08, true);
  }, [playTone]);

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close();
    };
  }, []);

  return { soundEnabled, setSoundEnabled, playReady, playSuccess, playEarly, playReset, playWaiting };
}

// ============================================================
// RATING HELPER
// ============================================================
function getRating(ms: number) {
  if (ms < 150) return { label: '🔥 Inhuman', color: 'var(--neon-red)' };
  if (ms < 200) return { label: '⚡ Elite', color: 'var(--neon-orange)' };
  if (ms < 250) return { label: '🎯 Great', color: 'var(--neon-cyan)' };
  if (ms < 300) return { label: '✅ Average', color: 'var(--neon-green)' };
  if (ms < 400) return { label: '😐 Slow', color: 'var(--text-secondary)' };
  return { label: '🐢 Very Slow', color: 'var(--text-muted)' };
}

// ============================================================
// CHEVRON ICON
// ============================================================
function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        flexShrink: 0,
        transition: 'transform 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
      }}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

// ============================================================
// SINGLE FAQ ITEM
// ============================================================
function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      style={{
        borderRadius: '8px',
        border: isOpen
          ? '1px solid rgba(0, 245, 255, 0.35)'
          : '1px solid rgba(255, 255, 255, 0.07)',
        background: isOpen
          ? 'rgba(0, 245, 255, 0.04)'
          : 'rgba(255, 255, 255, 0.02)',
        overflow: 'hidden',
        transition: 'border-color 0.22s ease, background 0.22s ease',
      }}
    >
      {/* Question row */}
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        id={`rt-faq-question-${question.slice(0, 15).replace(/\s+/g, '-')}`}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          padding: '16px 20px',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          fontFamily: 'inherit',
          fontWeight: 900,
          fontSize: '1rem',
          textTransform: 'uppercase',
          lineHeight: 1.45,
        }}
      >
        <span>{question}</span>
        <span>
          <ChevronIcon open={isOpen} />
        </span>
      </button>

      {/* Answer panel */}
      <div
        style={{
          maxHeight: isOpen ? '600px' : '0px',
          overflow: 'hidden',
          transition: 'max-height 0.32s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <p
          style={{
            margin: 0,
            padding: '0 1.25rem 1.1rem',
            color: '#2D3436',
            fontSize: '0.875rem',
            lineHeight: 1.75,
          }}
        >
          {answer}
        </p>
      </div>
    </div>
  );
}

// ============================================================
// FAQ ACCORDION SECTION
// ============================================================
function FAQSection() {
  const { tr } = usePageI18n(pageDict);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(prev => (prev === i ? null : i));
  };

  return (
    <div
      className="faq-wrapper"
      aria-label={tr("Frequently Asked Questions")}
      style={{
        marginTop: '2.5rem',
        borderRadius: '0px',
        padding: '1.5rem',
        border: '3px solid #000000',
        boxShadow: '5px 5px 0 0 #000000',
      }}
    >
      <h2
        style={{
          color: 'var(--neon-cyan)',
          fontSize: '1.25rem',
          fontWeight: 700,
          marginBottom: '1.25rem',
          marginTop: 0,
        }}
      >
        {tr("Frequently Asked Questions (FAQs)\r\n      ")}</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {FAQ_DATA.map(({ q, a }, i) => (
          <FAQItem
            key={i}
            question={q}
            answer={a}
            isOpen={openIndex === i}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
    </div>
  );
}

// ============================================================
// MAIN PAGE COMPONENT
// ============================================================
export default function ReactionTimePage() {
  const { tr } = usePageI18n(pageDict);
  const [phase, setPhase] = useState<Phase>('idle');
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [results, setResults] = useState<number[]>([]);
  const [round, setRound] = useState(0);
  const MAX_ROUNDS = 5;

  const startTime = useRef<number>(0);
  const waitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { soundEnabled, setSoundEnabled, playReady, playSuccess, playEarly, playReset, playWaiting } = useSoundEngine();

  useEffect(() => {
    return () => {
      if (waitTimer.current) clearTimeout(waitTimer.current);
    };
  }, []);

  const startWaiting = useCallback(() => {
    setPhase('waiting');
    playWaiting();
    const delay = 1500 + Math.random() * 3500;
    waitTimer.current = setTimeout(() => {
      setPhase('ready');
      startTime.current = performance.now();
      playReady();
    }, delay);
  }, [playWaiting, playReady]);

  const handleReset = useCallback(() => {
    if (waitTimer.current) clearTimeout(waitTimer.current);
    setPhase('idle');
    setRound(0);
    setResults([]);
    setReactionTime(null);
    playReset();
  }, [playReset]);

  const handleClick = useCallback(() => {
    if (phase === 'idle') {
      startWaiting();
      return;
    }
    if (phase === 'waiting') {
      if (waitTimer.current) clearTimeout(waitTimer.current);
      setPhase('early');
      playEarly();
      return;
    }
    if (phase === 'ready') {
      const t = Math.round(performance.now() - startTime.current);
      setReactionTime(t);
      setResults(prev => [...prev, t]);
      setRound(prev => prev + 1);
      setPhase('clicked');
      playSuccess();
      return;
    }
    if (phase === 'clicked' || phase === 'early') {
      if (round >= MAX_ROUNDS) {
        setPhase('idle');
        setRound(0);
        setResults([]);
        setReactionTime(null);
      } else {
        startWaiting();
      }
    }
  }, [phase, round, startWaiting, playEarly, playSuccess]);

  const avg = results.length > 0 ? Math.round(results.reduce((a, b) => a + b, 0) / results.length) : null;
  const best = results.length > 0 ? Math.min(...results) : null;

  const zoneColors = {
    idle:    { bg: 'var(--bg-card)',              border: 'var(--border)',                text: 'var(--text-muted)' },
    waiting: { bg: 'rgba(255,107,0,0.08)',         border: 'rgba(255,107,0,0.4)',          text: 'var(--neon-orange)' },
    ready:   { bg: 'rgba(0,255,136,0.1)',          border: 'rgba(0,255,136,0.5)',          text: 'var(--neon-green)' },
    clicked: { bg: 'rgba(0,245,255,0.08)',         border: 'rgba(0,245,255,0.4)',          text: 'var(--neon-cyan)' },
    early:   { bg: 'rgba(255,45,85,0.1)',          border: 'rgba(255,45,85,0.4)',          text: 'var(--neon-red)' },
  };

  const colors = zoneColors[phase];

  return (
    <>
      
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem 1.5rem' }}>

        {/* ---- HEADER ---- */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="section-label">{tr("Reaction Tool")}</div>
          <h1 className="tool-title">{tr("Reaction Time Test")}</h1>
          <p className="tool-subtitle">{tr("Test your reflexes — how fast do you respond to visual stimuli?")}</p>

          <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center' }}>
            <button
              onClick={() => setSoundEnabled(prev => !prev)}
              aria-label={soundEnabled ? 'Disable sound effects' : 'Enable sound effects'}
              aria-pressed={soundEnabled}
              style={{
                background: soundEnabled ? 'rgba(0,245,255,0.1)' : 'var(--bg-card)',
                border: `1px solid ${soundEnabled ? 'var(--neon-cyan)' : 'var(--border)'}`,
                color: soundEnabled ? 'var(--neon-cyan)' : 'var(--text-muted)',
                borderRadius: '8px',
                padding: '0.4rem 1rem',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all 0.2s',
              }}
            >
              <span aria-hidden="true">{soundEnabled ? '🔊' : '🔇'}</span>
              {soundEnabled ? tr("Sound On") : tr("Sound Off")}
            </button>
          </div>
        </div>

        {/* ---- ROUND INDICATOR ---- */}
        {round > 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {Array.from({ length: MAX_ROUNDS }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: '40px',
                  height: '8px',
                  borderRadius: '4px',
                  background: i < results.length ? 'var(--neon-cyan)' : 'var(--border)',
                  transition: 'background 0.3s',
                }}
              />
            ))}
          </div>
        )}

        {/* ---- MAIN INTERACTION ZONE ---- */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleClick}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); } }}
          style={{
            width: '100%',
            minHeight: '320px',
            borderRadius: '16px',
            border: `2px solid ${colors.border}`,
            background: colors.bg,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '1rem',
            userSelect: 'none',
            transition: 'all 0.15s ease',
            marginBottom: '1.5rem',
            boxShadow: phase === 'ready' ? '0 0 60px rgba(0,255,136,0.2)' : 'none',
          }}
        >
          {phase === 'idle' && (
            <>
              <span style={{ fontSize: '4rem' }}>⚡</span>
              <span style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--neon-cyan)' }}>{tr("Click to Start")}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {MAX_ROUNDS} {tr("rounds • Wait for green, then click!\r\n              ")}</span>
            </>
          )}
          {phase === 'waiting' && (
            <>
              <span style={{ fontSize: '4rem' }}>🔴</span>
              <span style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--neon-orange)' }}>{tr("Wait for it...")}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{tr("Don't click yet!")}</span>
            </>
          )}
          {phase === 'ready' && (
            <>
              <span style={{ fontSize: '4rem' }}>🟢</span>
              <span style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--neon-green)' }}>{tr("CLICK NOW!")}</span>
            </>
          )}
          {phase === 'clicked' && reactionTime !== null && (
            <>
              <span style={{ fontSize: '3rem' }}>✅</span>
              <div style={{ fontSize: 'clamp(3rem, 10vw, 5rem)', fontWeight: '900', color: 'var(--neon-cyan)' }}>
                {reactionTime}
                <span style={{ fontSize: '1.5rem', color: 'var(--text-muted)', marginLeft: '0.25rem' }}>{tr("ms")}</span>
              </div>
              <div style={{
                padding: '0.4rem 1rem',
                borderRadius: '50px',
                background: `${getRating(reactionTime).color}20`,
                border: `1px solid ${getRating(reactionTime).color}40`,
                color: getRating(reactionTime).color,
                fontWeight: '700',
              }}>
                {tr(getRating(reactionTime).label)}
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                {round >= MAX_ROUNDS ? tr("Click to see summary") : `Click for round ${round + 1}`}
              </span>
            </>
          )}
          {phase === 'early' && (
            <>
              <span style={{ fontSize: '3rem' }}>❌</span>
              <span style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--neon-red)' }}>{tr("Too Early!")}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {tr("Wait for the green signal. Click to retry.\r\n              ")}</span>
            </>
          )}
        </div>

        {/* ---- LIVE STATS ---- */}
        {results.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
            {[
              { value: avg ? `${avg}ms` : '—', label: 'Average', color: 'var(--neon-cyan)' },
              { value: best ? `${best}ms` : '—', label: 'Best', color: 'var(--neon-green)' },
              { value: `${results.length}/${MAX_ROUNDS}`, label: 'Rounds', color: 'var(--neon-orange)' },
            ].map(s => (
              <div key={s.label} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.25rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.75rem', fontWeight: '900', color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '0.2rem' }}>{tr(s.label)}</div>
              </div>
            ))}
          </div>
        )}

        {/* ---- ROUND TIMELINE ---- */}
        {results.length > 0 && (
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden', marginBottom: '1.5rem' }}>
            <div style={{ padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--border)', fontWeight: '700', fontSize: '0.85rem', color: 'var(--neon-cyan)' }}>
              {tr("📊 Round Results\r\n            ")}</div>
            <div style={{ padding: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {results.map((r, i) => (
                <div key={i} style={{
                  padding: '0.3rem 0.75rem',
                  borderRadius: '6px',
                  background: 'rgba(255,255,255,0.05)',
                  border: `1px solid var(--border)`,
                  fontSize: '0.8rem',
                  fontWeight: '700',
                  color: getRating(r).color,
                }}>
                  R{i + 1}: {r}{tr("ms\r\n                ")}</div>
              ))}
            </div>
          </div>
        )}

        {/* ---- REFERENCE BOX ---- */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden', marginBottom: '1.5rem' }}>
          <div style={{ padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--border)', fontWeight: '700', fontSize: '0.85rem', color: 'var(--neon-cyan)' }}>
            {tr("📈 Reaction Time Reference\r\n          ")}</div>
          <div style={{ padding: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem' }}>
            {[
              { range: '< 150ms',   label: 'Inhuman',    color: 'var(--neon-red)' },
              { range: '150–200ms', label: 'Elite Gamer', color: 'var(--neon-orange)' },
              { range: '200–250ms', label: 'Great',       color: 'var(--neon-cyan)' },
              { range: '250–300ms', label: 'Average',     color: 'var(--neon-green)' },
              { range: '300–400ms', label: 'Below Avg',   color: 'var(--text-secondary)' },
              { range: '400ms+',    label: 'Slow',        color: 'var(--text-muted)' },
            ].map(r => (
              <div key={r.range} style={{
                background: `${r.color}10`,
                border: `1px solid ${r.color}30`,
                borderRadius: '8px',
                padding: '0.6rem 0.8rem',
              }}>
                <div style={{ fontWeight: '700', color: r.color, fontSize: '0.9rem' }}>{r.range}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{tr(r.label)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ---- RESET BUTTON ---- */}
        <button className="btn btn-secondary" onClick={handleReset}>
          {tr("🔄 Reset\r\n        ")}</button>

        {/* ── MORE TOOLS GRID ── */}
        <section aria-label={tr("More Tools")} style={{ marginBottom: '3.5rem', marginTop: '3.5rem' }}>
          <h2 style={{
            fontWeight: 800, fontSize: '1.5rem', color: '#fff',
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
            {tr("What Is a Good Reaction Time?")}
          </h2>
          <p style={{ marginBottom: '1.25rem' }}>
            {tr("Most healthy adults land between 200 ms and 270 ms on a desktop monitor with a wired mouse. Competitive FPS players who warm up regularly often average 160–195 ms, while anything under 150 ms is rare without anticipation.")}
          </p>

          <h3 style={{ color: '#000000', fontSize: '1.15rem', fontWeight: '600', marginBottom: '0.75rem', marginTop: '1.75rem' }}>
            {tr("Why Your Score Changes Between Devices")}
          </h3>
          <ul style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem', listStyleType: 'disc' }}>
            <li style={{ marginBottom: '0.5rem' }}><strong>{tr("Monitor refresh rate:")}</strong> {tr("A 60 Hz screen only updates every 16.7 ms, whereas a 144 Hz or 240 Hz panel shows the green flash sooner and feels noticeably snappier.")}</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>{tr("Touchscreen vs mouse:")}</strong> {tr("Phones and trackpads usually add 30–60 ms of touch-sampling delay compared to a wired gaming mouse.")}</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>{tr("Sleep & focus:")}</strong> {tr("Being tired, distracted, or dehydrated easily adds 30–50 ms to your 5-round average.")}</li>
          </ul>

          <h3 style={{ color: '#000000', fontSize: '1.15rem', fontWeight: '600', marginBottom: '0.75rem', marginTop: '1.75rem' }}>
            {tr("How This Test Stays Accurate")}
          </h3>
          <p style={{ marginBottom: '2rem' }}>
            {tr("Timing uses your browser's high-resolution Performance clock with a randomized wait delay so you can't guess the rhythm. If you click while the box is still red, the round resets.")}
          </p>

          {/* ── FAQ ACCORDION ── */}
          <FAQSection />

        </section>
        {/* ================= SEO ARTICLE SECTION END ================= */}

      </div>
    </>
  );
}