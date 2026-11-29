"use client";

import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/CPSTestPage.json';
import { useLang } from '../contexts/LanguageContext';

import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  memo,
} from 'react';
import { createPortal } from 'react-dom';
import type { CSSProperties, ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { Maximize2, Minimize2, ExternalLink } from 'lucide-react';
import { ContextPill } from '../components/AIContextualAssistant';

const ContextSidebar = dynamic(
  () => import('../components/AIContextualAssistant').then((m) => m.ContextSidebar),
  { ssr: false }
);

// ─────────────────────────────────────────────
// TYPES & CONSTANTS
// ─────────────────────────────────────────────
type Phase = 'idle' | 'running' | 'done';
type ClickMode = 'left' | 'right';
interface ClickEvent { time: number; }
interface RippleItem { id: number; x: number; y: number; color: string; }
interface HistoryItem { cps: number; clicks: number; duration: number; }
interface GraphPoint { t: number; cps: number; }
interface TooltipData { x: number; y: number; t: number; rtCps: number; avgCps: number; }
interface RatingResult { label: string; emoji: string; color: string; stars: number; desc: string; }

const DURATIONS: number[] = [1, 2, 5, 10, 15, 30, 60];

// ─────────────────────────────────────────────
// STYLE CONSTANTS (stable references — no object churn per render)
// ─────────────────────────────────────────────
const h2Style: CSSProperties = {
  color: 'var(--neon-green, #00ff88)',
  fontSize: '1.5rem',
  fontWeight: '700',
  margin: '2.5rem 0 1rem',
  borderBottom: '1px solid rgba(255,255,255,0.07)',
  paddingBottom: '0.5rem',
};
const h3Style: CSSProperties = {
  color: 'var(--neon-orange, #ff9f43)',
  fontSize: '1.15rem',
  fontWeight: '700',
  margin: '1.5rem 0 0.5rem',
};
const pStyle: CSSProperties = {
  marginBottom: '1.25rem',
  color: '#2D3436',
};
const ulStyle: CSSProperties = {
  marginBottom: '1.5rem',
  paddingLeft: '1.5rem',
  color: '#2D3436',
  lineHeight: '1.9',
};
const codeStyle: CSSProperties = {
  background: 'rgba(0,245,255,0.1)',
  padding: '1px 6px',
  borderRadius: '4px',
  fontFamily: 'monospace',
  fontSize: '0.9em',
  color: 'var(--neon-cyan, #00f5ff)',
};

// ─────────────────────────────────────────────
// ARTICLE RESEARCH LINK (external reference citation used inside SeoArticle)
// ─────────────────────────────────────────────
const ArticleLink = memo(({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer nofollow"
    style={{
      color: 'var(--neon-cyan, #00f5ff)',
      textDecoration: 'none',
      fontWeight: 700,
      display: 'inline-flex',
      alignItems: 'center',
      gap: '3px',
      borderBottom: '1px dashed rgba(0,245,255,0.4)',
    }}
  >
    {children}
    <ExternalLink size={13} style={{ position: 'relative', top: '1px', flexShrink: 0 }} />
  </a>
));
ArticleLink.displayName = 'ArticleLink';

// ─────────────────────────────────────────────
// RATING HELPER (outside component — stable)
// ─────────────────────────────────────────────
function getRating(c: number): RatingResult {
  if (c >= 12) return { label: 'Machine',  emoji: '🤖', color: 'var(--neon-red,    #ff3838)', stars: 5, desc: '"Unbelievable processing! Your fingers execute inputs with cybernetic efficiency. Absolute dominance!"' };
  if (c >= 9)  return { label: 'Cheetah',  emoji: '🐆', color: 'var(--neon-orange, #ff9f43)', stars: 4, desc: '"Your fingers snap at blistering speed just like the speedie cat runs. Hail to the king of clicking!"' };
  if (c >= 7)  return { label: 'Fox',      emoji: '🦊', color: 'var(--neon-cyan,   #00d2d3)', stars: 3, desc: '"Sharp, quick, and tactical. You navigate the trigger points with impressive agility and cunning wit."' };
  if (c >= 5)  return { label: 'Turtle',   emoji: '🐢', color: 'var(--neon-green,  #10ac84)', stars: 2, desc: '"Slow and steady pace. A safe execution strategy, but you need to unleash your inner explosive power!"' };
  return       { label: 'Snail',   emoji: '🐌', color: 'var(--text-secondary,#8395a7)', stars: 1, desc: '"One crawl at a time. Relax your forearm muscles, upgrade your grip pattern, and try again!"' };
}

// ─────────────────────────────────────────────
// FAQ DATA (stable constant — 20 high-quality entries)
// ─────────────────────────────────────────────
const FAQ_DATA = [
  {
    q: "What is the best free CPS Test online?",
    a: "FixedAim's CPS Test at fixedaim.com/cps-test is a free, no-download click speed test that supports left click and right click modes, custom durations from 1 to 300 seconds, a live real-time CPS graph, session history, and anti-cheat detection. It works on PC, Mac, mobile, and tablet.",
  },
  {
    q: "How do I test my click speed online?",
    a: "Visit fixedaim.com/cps-test, select a test duration (default is 5 seconds), then click the large click area to start. Click as fast as possible until the timer runs out. Your CPS score, total clicks, peak CPS, and performance rank are shown instantly when the test ends.",
  },
  {
    q: "What is CPS in gaming?",
    a: "CPS stands for Clicks Per Second — the number of times you can click your mouse button in one second. In gaming, especially Minecraft PvP, higher CPS gives more hit registrations and better combat performance. Most gamers aim for 6–12 CPS depending on their game and playstyle.",
  },
  {
    q: "Is this CPS Test accurate?",
    a: "Yes. The tool uses the browser's performance.now() API for sub-millisecond click timestamping, a 50ms polling interval for live updates, and a dedicated click counter that is separate from the rolling-window memory used for live CPS display — making it immune to auto-clicker pruning. Every registered click is counted in the final score.",
  },
  {
    q: "What is a CPS Test?",
    a: "A CPS Test (Clicks Per Second Test) measures how many times you can click a mouse button within a set time period. It is used by gamers, hardware testers, and competitive players to benchmark their clicking speed and reflex ability.",
  },
  {
    q: "What is a good CPS score?",
    a: "For casual users, 5–7 CPS is normal. Competitive gamers typically reach 8–12 CPS. Professional Minecraft PvP players using Butterfly or Jitter techniques can achieve 14–20+ CPS.",
  },
  {
    q: "How do I improve my CPS?",
    a: "Practice daily using 1–5 second burst tests. Adopt a claw or fingertip grip, use a lightweight mouse, ensure your polling rate is 1000 Hz, and progressively learn Jitter or Butterfly Clicking techniques.",
  },
  {
    q: "Does CPS matter in gaming?",
    a: "Yes — especially in Minecraft PvP, PUBG single-fire modes, Fortnite building, and MOBA micro. Higher CPS directly translates to more hits per second, faster item use, and quicker ability rotations.",
  },
  {
    q: "Can CPS be trained over time?",
    a: "Absolutely. With consistent daily practice of 5–10 minutes, many users report noticeable improvement in CPS within a few weeks. Finger mobility exercises and interval sprint sessions accelerate progress.",
  },
  {
    q: "What is a Left Click CPS Test?",
    a: "A Left Click CPS Test measures how many times you can actuate your primary mouse button (Left Mouse Button / LMB) in one second. Left clicking is the universal standard for attacking in Minecraft PvP, single-tap shooting in FPS games, and executing high-APM commands across all desktop titles.",
  },
  {
    q: "What is a Right Click Test?",
    a: "A Right Click Test measures how many times you can click your secondary right mouse button (RMB) in one second (Right CPS). It is essential for measuring block placement speed in Minecraft (especially god-bridging and Breezily bridging), aiming down sights (ADS) in tactical shooters, and kiting/movement commands in MOBAs.",
  },
  {
    q: "What is Butterfly Clicking?",
    a: "Butterfly Clicking is an advanced technique where a gamer places two fingers (usually index and middle) on the same mouse button and rapidly alternates tapping it in a see-saw motion. On mice with low debounce settings, it easily produces 15–25+ CPS to maximize hit registration and knockback in PvP combat.",
  },
  {
    q: "What is Jitter Clicking?",
    a: "Jitter Clicking is a technique where you rapidly tense and contract your forearm, wrist, and hand muscles to produce controlled physical micro-vibrations that travel directly into your index fingertip. It reliably produces 10–14 CPS but requires claw/fingertip grip discipline to stabilize your aim.",
  },
  {
    q: "What is Drag Clicking?",
    a: "Drag Clicking is a method where you slide your finger across the textured matte surface of a mouse button at an angle, using skin-to-plastic friction to make the switch bounce rapidly. It produces extreme bursts of 25–60+ CPS (and 80+ CPS on specialized mice), widely used for Minecraft god-bridging.",
  },
  {
    q: "Is Butterfly Clicking cheating in Minecraft?",
    a: "Some competitive servers restrict or ban Butterfly Clicking because it can exceed typical single-finger click rates and trigger double-clicks. Always check specific server rules (such as Hypixel's click policies) before using this technique.",
  },
  {
    q: "Is Drag Clicking allowed on servers?",
    a: "Drag Clicking is banned on virtually all competitive servers (Hypixel, Minemen, Lunar) because its 30–60+ CPS output triggers automated anti-cheat filters (Watchdog/Karhu) as illegal macros. It should only be used on dedicated bridging servers.",
  },
  {
    q: "What mouse is best for high CPS?",
    a: "Ultralight mice with optical switches (like Razer Viper V3 Pro, Logitech G Pro X Superlight 2, or Glorious Model O 2) are ideal. Look for mice under 80 g with switches rated for 50 M+ clicks and low actuation force.",
  },
  {
    q: "Does DPI affect CPS?",
    a: "No. DPI controls cursor movement sensitivity and has no effect on clicking speed. CPS is determined purely by your finger biomechanics and mouse switch actuation speed.",
  },
  {
    q: "Can mobile users take the CPS Test?",
    a: "Yes. The test supports touch input on mobile and tablet devices. Tap the click zone to start. Note that mobile CPS is typically lower (2–5 CPS) due to touchscreen response latency.",
  },
  {
    q: "What games need high CPS the most?",
    a: "Minecraft 1.8 PvP, PUBG: Battlegrounds (semi-auto weapons), Roblox combat games, Fortnite building, and any game with manual-fire mechanics. MOBA games also benefit from fast clicking for last-hits and micro.",
  },
  {
    q: "What is Jitter Clicking?",
    a: "Jitter Clicking is a technique where you rapidly tense and relax your forearm muscles to generate vibrations that translate into fast mouse clicks, typically producing 10–14 CPS. Overuse can cause forearm strain.",
  },
  {
    q: "Can high CPS damage your hand?",
    a: "Yes. Aggressive clicking techniques stress forearm tendons and wrist joints, potentially causing Repetitive Strain Injury (RSI). Take regular breaks, stretch, and stop immediately if you feel any pain.",
  },
  {
    q: "What is the world record CPS?",
    a: "Unofficial community records suggest top single-finger clicking speeds of around 14–16 CPS in 5-second tests. Drag-clicking figures exceed 40 CPS but are mechanically assisted and not widely recognized as standard human performance.",
  },

  {
    q: "What is the difference between CPS and APM?",
    a: "CPS measures raw mouse click speed. APM (Actions Per Minute) is a broader metric used in strategy games that includes all mouse clicks, keyboard inputs, and ability activations. High CPS contributes to high APM.",
  },
  {
    q: "How does the anti-cheat system work?",
    a: "The system analyzes click intervals for biological impossibility, entropy of timing patterns, mouse movement activity, tab/window visibility events, and untrusted synthetic event flags to detect macros and auto-clickers.",
  },
  {
    q: "What is the best test duration for benchmarking?",
    a: "The 5-second test is the industry standard. Use 1-second tests for peak burst measurement, 10-second tests for consistency evaluation, and 30-second tests for stamina and fatigue-curve analysis.",
  },
  {
    q: "Does mouse weight affect CPS?",
    a: "Yes. Lighter mice (under 80 g) require less energy and generate less counter-vibration during fast clicking. Ultralight mice can improve sustainable CPS by 1–3 points over heavier alternatives.",
  },
  {
    q: "Can I use a trackpad for the CPS Test?",
    a: "Yes, but trackpad CPS is significantly lower (2–4 CPS typical) because trackpad surfaces have higher physical resistance and slower mechanical feedback compared to dedicated mouse buttons.",
  },
  {
    q: "What is a Right Click CPS Test?",
    a: "A Right Click CPS Test measures how many times you can right-click your mouse button within a set time period. It uses the same precision timing as the left-click test but registers only right mouse button inputs, making it ideal for benchmarking your ring or middle finger speed independently.",
  },
  {
    q: "Is right click CPS faster or slower than left click CPS?",
    a: "For most users, right click CPS is 1–3 points lower than left click CPS. The right mouse button is typically operated by the ring or middle finger, which has less fast-twitch muscle fiber density and weaker independent motor control compared to the index finger used for left clicking.",
  },
  {
    q: "Why does right click speed matter in gaming?",
    a: "Right click speed is critical in games where the right button controls abilities, ADS (Aim Down Sights), block actions, or context menus. In Minecraft, right-clicking places blocks and uses items — faster right-click CPS means faster bridging, item use, and ability cycling. In many RPGs and MOBAs, right click governs movement commands and attack targeting.",
  },
  {
    q: "Does right clicking carry any injury risk?",
    a: "Yes. Rapid right clicking engages the ring finger extensor tendons which are generally weaker and less conditioned than the index finger. Prolonged high-speed right clicking can cause lateral forearm strain. Limit right click sprint sessions to under 30 seconds and stretch between attempts.",
  },
  {
    q: "How do I switch between Left Click and Right Click test modes?",
    a: "Use the Left / Right mode toggle in the control bar above the click area. Switching modes resets the current test. In Right Click mode, the browser context menu is disabled inside the click area so your right clicks are counted accurately without interruption.",
  },
  {
    q: "What is a good right click CPS score?",
    a: "A score of 4–6 right CPS is average for casual users. Competitive players typically achieve 6–9 right CPS. Scores above 10 right CPS are considered elite and require deliberate daily practice targeting ring finger independence and speed.",
  },
  {
    q: "Can I train my right click speed separately?",
    a: "Yes. Use the Right Click mode in short daily sessions — 5 to 10 repeats of 5-second tests with 30-second rest periods. This builds independent ring finger fast-twitch endurance without cross-contaminating your left click muscle memory.",
  },
];

// ─────────────────────────────────────────────
// SUB-COMPONENTS (memoised)
// ─────────────────────────────────────────────

/** Memoised stat card — prevents re-renders from parent interval ticks */
const StatCard = memo(({ value, label, color }: { value: string | number; label: string; color: string }) => (
  <div
    className="cps-stat-card"
    style={{
      background: 'var(--bg-card,#1e2235)',
      border: '1px solid var(--border,#2a3047)',
      borderRadius: '12px',
      padding: '1.25rem',
      textAlign: 'center',
    }}
  >
    <div
      className="cps-stat-value"
      style={{
        fontSize: 'clamp(1.75rem,5vw,3rem)',
        fontWeight: '900',
        color,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {value}
    </div>
    <div
      className="cps-stat-label"
      style={{
        fontSize: '0.75rem',
        color: 'var(--text-muted,#8395a7)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginTop: '0.25rem',
      }}
    >
      {label}
    </div>
  </div>
));
StatCard.displayName = 'StatCard';

/** Breadcrumb navigation */
const Breadcrumb = memo(() => { const { tr } = usePageI18n(pageDict); return ((
  <nav aria-label={tr("Breadcrumb")} style={{ marginBottom: '1rem' }}>
    <ol
      style={{
        display: 'flex',
        gap: '0.4rem',
        listStyle: 'none',
        padding: 0,
        margin: 0,
        fontSize: '0.8rem',
        color: 'var(--text-muted,#8395a7)',
        flexWrap: 'wrap',
      }}
    >
      {[
        { label: 'Home',        href: '/' },
        { label: 'Mouse Tools', href: '/mouse' },
        { label: 'CPS Test',    href: '/cps-test', current: true },
      ].map((item, i, arr) => (
        <li key={item.href} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          {item.current ? (
            <span aria-current="page" style={{ color: '#000000' }}>
              {tr(item.label)}
            </span>
          ) : (
            <a href={item.href} style={{ color: 'var(--text-muted,#8395a7)', textDecoration: 'none' }}>
              {tr(item.label)}
            </a>
          )}
          {i < arr.length - 1 && <span aria-hidden="true">›</span>}
        </li>
      ))}
    </ol>
  </nav>
)); });
Breadcrumb.displayName = 'Breadcrumb';

/** Skeleton placeholder for lazy sections */
const SectionSkeleton = memo(({ label }: { label: string }) => (
  <div
    style={{
      background: 'var(--bg-card,#1e2235)',
      border: '1px solid var(--border,#2a3047)',
      borderRadius: '16px',
      padding: '2rem',
      marginTop: '2rem',
      textAlign: 'center',
      color: 'var(--text-muted,#8395a7)',
    }}
  >
    {label}
  </div>
));
SectionSkeleton.displayName = 'SectionSkeleton';

// ─────────────────────────────────────────────
// SESSION HISTORY (memoised heavy component)
// ─────────────────────────────────────────────
const SessionHistory = memo(({ history }: { history: HistoryItem[] }) => { const { tr } = usePageI18n(pageDict); return ((
  <section
    style={{
      background: 'var(--bg-card,#1e2235)',
      border: '1px solid var(--border,#2a3047)',
      borderRadius: '16px',
      overflow: 'hidden',
      marginBottom: '2rem',
    }}
    aria-label={tr("Session History")}
  >
    <h2
      style={{
        padding: '1rem 1.25rem',
        borderBottom: '1px solid var(--border,#2a3047)',
        fontWeight: '700',
        fontSize: '0.9rem',
        color: '#000000',
        margin: '0',
      }}
    >
      {tr("📊 Session History Table\n    ")}</h2>
    <div role="table" aria-label={tr("Recent Test Runs")}>
      {history.map((h, i) => {
        const rating = getRating(h.cps);
        return (
          <div
            key={i}
            role="row"
            className="cps-history-row"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.75rem 1.25rem',
              borderBottom: i < history.length - 1 ? '1px solid var(--border,#2a3047)' : 'none',
              fontSize: '0.875rem',
            }}
          >
            <span style={{ color: 'var(--text-muted,#8395a7)' }}>#{history.length - i}</span>
            <span style={{ color: '#000000', fontWeight: '700' }}>{h.cps} CPS</span>
            <span style={{ color: '#2D3436' }}>{h.clicks} {tr("clicks")}</span>
            <span style={{ color: 'var(--text-muted,#8395a7)' }}>{h.duration}{tr("s test")}</span>
            <span style={{ color: rating.color, fontWeight: '600' }}>{tr(rating.label)}</span>
          </div>
        );
      })}
    </div>
  </section>
)); });
SessionHistory.displayName = 'SessionHistory';

// ─────────────────────────────────────────────
// FAQ ACCORDION (memoised heavy component)
// ─────────────────────────────────────────────
const FaqSection = memo(() => {
  const { tr } = usePageI18n(pageDict);
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState<boolean>(false);
  const visibleFaqs = showAll ? FAQ_DATA : FAQ_DATA.slice(0, 8);

  return (
    <section aria-label={tr("Frequently Asked Questions")} style={{ marginBottom: '3rem', marginTop: '2rem' }}>
      <h2
        style={{
          fontWeight: 900,
          fontSize: '1.75rem',
          color: '#000000',
          marginTop: 0,
          marginBottom: '1.5rem',
          borderBottom: '3px solid #000000',
          paddingBottom: '0.75rem',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textTransform: 'uppercase',
          fontFamily: "'Public Sans', 'Barlow Condensed', sans-serif"
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
        {tr("Frequently Asked Questions\n      ")}</h2>
      <div role="list" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {visibleFaqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div
              key={i}
              role="listitem"
              style={{ border: '3px solid #000000', borderRadius: '0px', boxShadow: '4px 4px 0 0 #000000', background: '#FFFFFF', overflow: 'hidden', marginBottom: '8px' }}
            >
              <button
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  background: isOpen ? '#FFF6D6' : '#FFFFFF',
                  border: 'none',
                  borderBottom: isOpen ? '3px solid #000000' : 'none',
                  padding: '16px 20px',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  color: '#000000',
                  fontWeight: 900,
                  fontSize: '1rem',
                  textTransform: 'uppercase'
                }}
              >
                <span>{tr(faq.q)}</span>
                {isOpen ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><polyline points="18 15 12 9 6 15"></polyline></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><polyline points="6 9 12 15 18 9"></polyline></svg>
                )}
              </button>
              {isOpen && (
                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-question-${i}`}
                  style={{ padding: '16px 20px 18px', backgroundColor: '#FFFFFF' }}
                >
                  <p
                    style={{
                      color: '#2D3436',
                      fontSize: '0.96rem',
                      lineHeight: '1.7',
                      margin: 0,
                      fontWeight: 500,
                    }}
                  >
                    {tr(faq.a)}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {!showAll && (
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <button
            onClick={() => setShowAll(true)}
            style={{
              background: '#FFE033',
              border: '3px solid #000000',
              boxShadow: '4px 4px 0 0 #000000',
              color: '#000000',
              padding: '0.6rem 1.8rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '700',
              fontSize: '0.85rem',
              transition: 'all 0.2s',
            }}
          >
            {tr("Show all ")}{FAQ_DATA.length} {tr("FAQs ↓\n          ")}</button>
        </div>
      )}
    </section>
  );
});
FaqSection.displayName = 'FaqSection';

// ─────────────────────────────────────────────
// SEO ARTICLE (memoised heavy component — ~3000 words)
// ─────────────────────────────────────────────
const SeoArticle = memo(() => {
  const { tr } = usePageI18n(pageDict);
  const { localeHref } = useLang();
  return (
  <>
    <hr style={{ border: 0, borderTop: '1px solid var(--border)', margin: '3rem 0' }} />
    <article className="cps-article" style={{ color: '#2D3436', fontSize: '0.95rem', lineHeight: '1.8' }}>

      <h2 style={{ fontWeight: '800', fontSize: '1.75rem', marginBottom: '1rem', color: '#000000', marginTop: '0' }}>
        {tr("CPS Test — Click Speed Testing Guide\n      ")}</h2>
      <p style={pStyle}>
        A <strong>{tr("CPS Test")}</strong> {tr("(Clicks Per Second) measures how many times you can click your mouse\n        per second. Used by Minecraft PvP players, FPS gamers, and hardware enthusiasts to benchmark\n        click speed and track improvement. Our tool is modeled after the Kohi Click Test format, with\n        added right click mode, live graph, and anti-cheat detection.\n      ")}</p>

      <h2 style={h2Style}>{tr("What is a Good CPS Score?")}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(130px,1fr))', gap: '0.6rem', margin: '0.75rem 0 1.25rem' }}>
        {[
          { range: '1–4', label: '🐌 Beginner', color: '#8395a7' },
          { range: '5–6', label: '🐢 Casual',   color: '#10ac84' },
          { range: '7–9', label: '🦊 Intermediate', color: '#00d2d3' },
          { range: '10–12', label: '🐆 Advanced', color: '#ff9f43' },
          { range: '13+',  label: '🤖 Elite',    color: '#ff3838' },
        ].map(t => (
          <div key={t.range} style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '0.7rem', border: `1px solid ${t.color}40`, textAlign: 'center' }}>
            <div style={{ fontWeight: '800', color: t.color }}>{t.range} CPS</div>
            <div style={{ fontSize: '0.78rem', color: '#2D3436', marginTop: '2px' }}>{tr(t.label)}</div>
          </div>
        ))}
      </div>
      <p style={pStyle}>
        {tr("These are approximate community benchmarks. 6–8 CPS is normal for casual players; 10+ CPS is\n        competitive. Hardware, grip style, and technique all affect your score.\n      ")}</p>

      {/* ── CONTEXTUAL SPEED BENCHMARKS & PILL BADGES ── */}
      <p style={pStyle}>
        {tr("The average CPS score in this mode is between 5 and 7. Players using techniques like jitter or butterfly clicking can reach up to 10-12 clicks per second. Beyond that, scores of 13+ are typically seen in highly trained users using gaming-grade mice.")}{' '}
        <ContextPill
          label="Click speed tester"
          variant="blue"
          topicId="cps-test"
          query="What is a click speed tester and how does it measure CPS?"
        />
      </p>

      <h2 style={h2Style}>{tr("How to Improve Your Clicking Speed?")}</h2>
      <ul style={ulStyle}>
        <li>
          <strong>{tr("Master advanced techniques:")}</strong> {tr("Try")}{' '}
          <ContextPill
            label="jitter clicking"
            variant="green"
            icon="none"
            topicId="jitter-clicking"
            query="How does jitter clicking work and how can I master it safely?"
          />
          {tr(", butterfly clicking, or drag clicking.\n        ")}</li>
        <li>
          <strong>{tr("Use a")}{' '}
          <ContextPill
            label="gaming"
            variant="green"
            icon="newspaper"
            topicId="gaming-mouse"
            query="What are the best gaming mouse brands like Razer, Logitech, or Glorious for high CPS?"
          />
          {' '}{tr("mouse:")}</strong> {tr("Brands like Razer, Logitech, or Glorious offer responsive click rates.\n        ")}</li>
        <li>
          <strong>{tr("Avoid trackpads:")}</strong> {tr("Trackpads are slower and limit finger placement and speed.\n        ")}</li>
        <li>
          <strong>{tr("Stay consistent:")}</strong> {tr("Practicing daily builds muscle memory and click rhythm.\n        ")}</li>
      </ul>

      <h2 style={h2Style}>{tr("Start Practicing Now")}</h2>
      <p style={pStyle}>
        {tr("Take the 5-second CPS Test below and track your performance. Want to try different durations? Go back to the")}{' '}
        <ContextPill
          label="Click Test"
          variant="green"
          icon="none"
          topicId="click-test"
          query="What are the different click test durations like 1s, 2s, 10s, and more on FixedAim?"
        />
        {' '}{tr("homepage to explore all modes like 1s, 2s, 10s, and more.\n      ")}</p>

      {/* ── 0. WHAT IS LEFT CLICK CPS TEST? ── */}
      <h2 style={h2Style}>{tr("What is a Left Click CPS Test? (Primary Click Speed)")}</h2>
      <p style={pStyle}>
        A <strong>{tr("Left Click CPS Test")}</strong> {tr("measures the raw clicking speed of your primary left mouse button (LMB)\n        using your index finger within a chosen timeframe. As the primary input across virtually every desktop game and application,\n        your left click CPS directly impacts your weapon fire rate in tactical shooters, hit registration and knockback in Minecraft PvP,\n        and action execution speed in fast-paced MOBAs.\n      ")}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', margin: '1rem 0 1.5rem' }}>
        <div style={{ background: 'rgba(0,255,136,0.04)', border: '1px solid rgba(0,255,136,0.15)', borderRadius: '10px', padding: '1rem' }}>
          <h3 style={{ color: 'var(--neon-green, #00ff88)', fontSize: '1rem', fontWeight: 700, margin: '0 0 0.5rem' }}>{tr("⚔️ Combat &amp; Knockback Reduction")}</h3>
          <p style={{ fontSize: '0.88rem', color: '#2D3436', margin: 0, lineHeight: '1.6' }}>
            {tr("In Minecraft 1.8 PvP, higher left-click CPS registers more attacks, reduces incoming knockback, and allows you to combo-lock opponents before they can retaliate.\n          ")}</p>
        </div>
        <div style={{ background: 'rgba(0,245,255,0.04)', border: '1px solid rgba(0,245,255,0.15)', borderRadius: '10px', padding: '1rem' }}>
          <h3 style={{ color: 'var(--neon-cyan, #00f5ff)', fontSize: '1rem', fontWeight: 700, margin: '0 0 0.5rem' }}>{tr("🔫 Semi-Auto &amp; Single-Tap Fire")}</h3>
          <p style={{ fontSize: '0.88rem', color: '#2D3436', margin: 0, lineHeight: '1.6' }}>
            {tr("In shooters like CS2, Valorant, and PUBG, rapid left click actuation allows semi-automatic rifles, DMRs, and pistols to reach their maximum cyclic fire caps without delay.\n          ")}</p>
        </div>
        <div style={{ background: 'rgba(255,159,67,0.04)', border: '1px solid rgba(255,159,67,0.15)', borderRadius: '10px', padding: '1rem' }}>
          <h3 style={{ color: 'var(--neon-orange, #ff9f43)', fontSize: '1rem', fontWeight: 700, margin: '0 0 0.5rem' }}>{tr("🖱️ Universal Technique Compatibility")}</h3>
          <p style={{ fontSize: '0.88rem', color: '#2D3436', margin: 0, lineHeight: '1.6' }}>
            {tr("Left click is the natural home for all core techniques—Normal Clicking (6–9 CPS), Jitter Clicking (10–14 CPS), and Butterfly Clicking (15–25+ CPS).\n          ")}</p>
        </div>
      </div>

      {/* ── YOUTUBE VIDEO EMBED ── */}
      <div style={{
        margin: '2rem 0 2.5rem',
        background: 'var(--bg-card, #1e2235)',
        border: '1px solid var(--border, #2a3047)',
        borderRadius: '16px',
        padding: '1.25rem',
        textAlign: 'center'
      }}>
        <h3 style={{ color: '#fff', fontSize: '1.15rem', fontWeight: '700', marginBottom: '1rem' }}>
          {tr("📹 Watch: Left Click CPS Test &amp; Click Speed Guide\n        ")}</h3>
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
            src="https://www.youtube.com/embed/mpkH7MphzQY?si=5E9kEB52e4RwR5uB"
            title={tr("YouTube video player")}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>

      {/* ── 1. WHAT IS RIGHT CLICK TEST? ── */}
      <h2 style={h2Style}>{tr("What is a Right Click Test? (Right CPS)")}</h2>
      <p style={pStyle}>
        A <strong>{tr("Right Click Test")}</strong> {tr("(also referred to as a Right CPS Test) measures how many times you can actuate your\n        secondary right mouse button (RMB) within a set duration. While most gamers benchmark their primary left click for standard\n        attacks, right-click speed and stamina are just as vital in modern competitive gaming:\n      ")}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', margin: '1rem 0 1.5rem' }}>
        <div style={{ background: 'rgba(0,245,255,0.04)', border: '1px solid rgba(0,245,255,0.15)', borderRadius: '10px', padding: '1rem' }}>
          <h3 style={{ color: 'var(--neon-cyan, #00f5ff)', fontSize: '1rem', fontWeight: 700, margin: '0 0 0.5rem' }}>{tr("🧱 Minecraft Bridging &amp; Defense")}</h3>
          <p style={{ fontSize: '0.88rem', color: '#2D3436', margin: 0, lineHeight: '1.6' }}>
            {tr("Placing blocks while speed-bridging, god-bridging, or clutching over the void relies entirely on right-click output. Reaching 12–20+ Right CPS ensures uninterrupted block placement directly under your player model.\n          ")}</p>
        </div>
        <div style={{ background: 'rgba(255,159,67,0.04)', border: '1px solid rgba(255,159,67,0.15)', borderRadius: '10px', padding: '1rem' }}>
          <h3 style={{ color: 'var(--neon-orange, #ff9f43)', fontSize: '1rem', fontWeight: 700, margin: '0 0 0.5rem' }}>{tr("🎯 Tactical FPS Scoping &amp; ADS")}</h3>
          <p style={{ fontSize: '0.88rem', color: '#2D3436', margin: 0, lineHeight: '1.6' }}>
            {tr("In CS2, Valorant, Apex Legends, and Call of Duty, right click governs Aim Down Sights (ADS), secondary fire modes (like the Valorant Classic right-click burst), sniper zoom adjustments, and weapon attachments.\n          ")}</p>
        </div>
        <div style={{ background: 'rgba(0,255,136,0.04)', border: '1px solid rgba(0,255,136,0.15)', borderRadius: '10px', padding: '1rem' }}>
          <h3 style={{ color: 'var(--neon-green, #00ff88)', fontSize: '1rem', fontWeight: 700, margin: '0 0 0.5rem' }}>{tr("⚔️ MOBA Navigation &amp; Kiting")}</h3>
          <p style={{ fontSize: '0.88rem', color: '#2D3436', margin: 0, lineHeight: '1.6' }}>
            {tr("In League of Legends and Dota 2, virtually every movement order, micro-pathfinding tap, and stutter-stepping (orb-walking) command is executed via right click. Higher right-click APM directly improves positioning precision.\n          ")}</p>
        </div>
      </div>
      <p style={pStyle}>
        <strong>{tr("Right Click vs Left Click CPS:")}</strong> {tr("Most players score ")}<strong>{tr("1 to 3 CPS lower")}</strong> {tr("on right click than on left click.\n        This discrepancy happens because the human middle finger typically has slightly less isolated motor conditioning than the index finger.\n        You can test and train your middle finger reflexes by toggling the ")}<strong style={{ color: 'var(--neon-cyan, #00f5ff)' }}>{tr("Right Click")}</strong> {tr("mode button above the test zone.\n      ")}</p>

      {/* ── 2. WHAT IS BUTTERFLY CLICK TEST? ── */}
      <h2 style={h2Style}>{tr("What is Butterfly Click Test? (The Dual-Finger Flutter)")}</h2>
      <p style={pStyle}>
        A <strong>{tr("Butterfly Click Test")}</strong> {tr("benchmarks the butterfly clicking technique—an advanced clicking method where a gamer positions\n        two fingers (usually the index and middle finger) on the same mouse button and rapidly alternates tapping it in a fluid, see-saw motion\n        resembling a butterfly fluttering its wings.\n      ")}</p>
      <ul style={ulStyle}>
        <li><strong>{tr("Typical CPS Range:")}</strong> <span style={{ color: 'var(--neon-cyan, #00f5ff)', fontWeight: 700 }}>{tr("15 to 25+ CPS")}</span> {tr("(and up to 30 CPS on mice with tunable debounce time).")}</li>
        <li><strong>{tr("Aim Precision:")}</strong> <span style={{ color: 'var(--neon-green, #00ff88)', fontWeight: 700 }}>{tr("High (8/10)")}</span> {tr("— because the palm and base of the hand rest comfortably on the mouse shell, tracking targets remains relatively smooth.")}</li>
        <li><strong>{tr("Physical Strain:")}</strong> <span style={{ color: '#ff9f43', fontWeight: 700 }}>{tr("Moderate")}</span> {tr("— relies on finger tendon agility rather than intense full-arm contractions.")}</li>
      </ul>
      <h3 style={h3Style}>{tr("The Double-Clicking Switch Secret")}</h3>
      <p style={pStyle}>
        {tr("The true power of butterfly clicking stems from mechanical switch debounce behavior. On popular gaming mice such as the ")}<em>{tr("Glorious Model O/D")}</em>,
        <em>{tr("Roccat Kain 100/120")}</em>{tr(", and ")}<em>{tr("Bloody A70")}</em>{tr(", players can configure software debounce delays down to 0–4ms. As each finger strikes and rebounds,\n        the electrical contacts bounce, registering ")}<strong>{tr("two distinct click signals per individual tap")}</strong>.
      </p>
      <div style={{ background: 'rgba(255,56,56,0.06)', borderLeft: '4px solid #ff3838', padding: '0.9rem 1.25rem', borderRadius: '0 8px 8px 0', margin: '1rem 0 1.5rem' }}>
        <strong style={{ color: '#ff3838', display: 'block', marginBottom: '0.3rem' }}>{tr("⚠️ Server Anti-Cheat &amp; Click Caps:")}</strong>
        <p style={{ margin: 0, fontSize: '0.88rem', color: '#2D3436', lineHeight: '1.6' }}>
          {tr("Because butterfly clicking with double clicks closely mimics automated click macros, strict competitive servers (Hypixel, Minemen Club, Badlion)\n          enforce hit registration caps (often 15–20 CPS) or utilize anti-cheat monitors (Watchdog/Karhu). Always check your server's rules regarding debounce modification.\n        ")}</p>
      </div>

      {/* ── 3. WHAT IS JITTER CLICK TEST? ── */}
      <h2 style={h2Style}>{tr("What is Jitter Click Test? (Forearm Muscle Vibration)")}</h2>
      <p style={pStyle}>
        A <strong>{tr("Jitter Click Test")}</strong> {tr("evaluates your speed and endurance when using the jitter clicking technique. In jitter clicking, you\n        deliberately tense and stiffen the muscles throughout your forearm, wrist, and hand to trigger rapid, involuntary-like tremors and micro-spasms.\n        These high-frequency physical vibrations are channeled directly into your index fingertip to strike the mouse button repeatedly.\n      ")}</p>
      <ul style={ulStyle}>
        <li><strong>{tr("Typical CPS Range:")}</strong> <span style={{ color: 'var(--neon-cyan, #00f5ff)', fontWeight: 700 }}>{tr("10 to 14+ CPS")}</span> {tr("reliably with a single finger.")}</li>
        <li><strong>{tr("Aim Precision:")}</strong> <span style={{ color: '#ff9f43', fontWeight: 700 }}>{tr("Difficult (5/10)")}</span> {tr("— because your entire arm vibrates, steadying the crosshair requires a firm claw or fingertip grip with high thumb/pinky anchoring.")}</li>
        <li><strong>{tr("Hardware Independence:")}</strong> {tr("Jitter clicking works on virtually any mouse (office or gaming) since it relies entirely on biological muscle frequency rather than switch bounce.")}</li>
      </ul>
      <h3 style={h3Style}>{tr("Ergonomics &amp; Health Guidelines")}</h3>
      <p style={pStyle}>
        {tr("Sustained isometric forearm contraction places significant mechanical load on your flexor tendons and the median nerve in your carpal tunnel.\n        To practice jitter clicking safely:\n      ")}</p>
      <ul style={ulStyle}>
        <li><strong>{tr("Keep Bursts Short:")}</strong> {tr("Limit jitter clicking to quick 5–10 second combat bursts rather than shaking your arm constantly throughout a match.")}</li>
        <li><strong>{tr("Stretch and Warm Up:")}</strong> {tr("Perform wrist rotations and finger extensor stretches before competitive PvP sessions.")}</li>
        <li><strong>{tr("Heed Warning Signs:")}</strong> {tr("If you feel burning sensations, joint pain, or finger numbness, stop immediately and rest (see the")}{' '}
        <ArticleLink href="https://my.clevelandclinic.org/health/diseases/17424-repetitive-strain-injury">{tr("Cleveland Clinic RSI guide")}</ArticleLink>).</li>
      </ul>

      {/* ── 4. WHAT IS DRAG CLICK TEST? ── */}
      <h2 style={h2Style}>{tr("What is Drag Click Test? (Surface Friction Gliding)")}</h2>
      <p style={pStyle}>
        A <strong>{tr("Drag Click Test")}</strong> {tr("measures the most mechanically extreme clicking technique in gaming. Rather than tapping downward, a player\n        gently pulls or drags their finger across the mouse button at a shallow angle. The dynamic friction between your skin and the textured matte plastic\n        causes your finger to stick and slip rapidly, sending a continuous wave of micro-bounces into the switch.\n      ")}</p>
      <ul style={ulStyle}>
        <li><strong>{tr("Typical CPS Range:")}</strong> <span style={{ color: '#ff3838', fontWeight: 700 }}>{tr("25 to 60+ CPS")}</span> {tr("in short drags; over ")}<strong>{tr("80 to 100+ CPS")}</strong> {tr("on long continuous drags with grip tape!")}</li>
        <li><strong>{tr("Primary Application:")}</strong> <span style={{ color: 'var(--neon-green, #00ff88)', fontWeight: 700 }}>{tr("Minecraft God-Bridging")}</span> {tr("— laying down a bridge of blocks while sprinting backwards without sneaking.")}</li>
        <li><strong>{tr("Aim Control:")}</strong> <span style={{ color: '#ff3838', fontWeight: 700 }}>{tr("Very Low (2/10)")}</span> {tr("— dragging moves your hand across the shell, making enemy crosshair tracking during melee combat nearly impossible.")}</li>
      </ul>
      <h3 style={h3Style}>{tr("Hardware Requirements for Drag Clicking")}</h3>
      <p style={pStyle}>
        {tr("Drag clicking cannot be performed on every mouse. Optical switches (common in newer Razer and Logitech mice) eliminate switch bounce and will not register drag clicks properly. To achieve high drag CPS:\n      ")}</p>
      <ul style={ulStyle}>
        <li><strong>{tr("Matte or Textured Surface:")}</strong> {tr("You need a textured matte shell or grip tape (electrical tape, Razer grip tape, or masking tape) to maximize skin friction.")}</li>
        <li><strong>{tr("Mechanical Switches with Low Debounce:")}</strong> {tr("Mice like the ")}<em>{tr("A4Tech Bloody A60 / A70")}</em>, <em>{tr("Roccat Kone Pro / AIMO")}</em>{tr(", and ")}<em>{tr("Glorious Model O")}</em> {tr("are community benchmarks for drag clicking.")}</li>
        <li><strong>{tr("Server Warning:")}</strong> {tr("Because drag clicking produces 30–80+ CPS, virtually all competitive PvP servers (Hypixel, Minemen, Lunar) ban drag clicking, and automated anti-cheat watchdogs will immediately ban you for macro exploitation. Only use drag clicking on dedicated bridging practice servers.")}</li>
      </ul>

      {/* ── 5. COMPARISON TABLE ── */}
      <h2 style={h2Style}>{tr("Clicking Techniques Comparison Table")}</h2>
      <div style={{ overflowX: 'auto', margin: '1.25rem 0 2rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', textAlign: 'left', minWidth: '640px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(0,245,255,0.3)', color: '#fff', background: 'rgba(0,245,255,0.06)' }}>
              <th style={{ padding: '0.75rem 0.85rem' }}>{tr("Technique")}</th>
              <th style={{ padding: '0.75rem 0.85rem' }}>{tr("Average CPS")}</th>
              <th style={{ padding: '0.75rem 0.85rem' }}>{tr("Aim Control")}</th>
              <th style={{ padding: '0.75rem 0.85rem' }}>{tr("Strain Risk")}</th>
              <th style={{ padding: '0.75rem 0.85rem' }}>{tr("Server Status")}</th>
              <th style={{ padding: '0.75rem 0.85rem' }}>{tr("Best Used For")}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <td style={{ padding: '0.7rem 0.85rem', fontWeight: 700, color: 'var(--neon-green, #00ff88)' }}>{tr("Normal Click")}</td>
              <td style={{ padding: '0.7rem 0.85rem' }}>{tr("6 – 9 CPS")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#10ac84' }}>{tr("10 / 10 (Perfect)")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#10ac84' }}>{tr("Very Low")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#10ac84' }}>{tr("100% Allowed")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted, #9ca3af)' }}>{tr("All games, daily browsing")}</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <td style={{ padding: '0.7rem 0.85rem', fontWeight: 700, color: 'var(--neon-cyan, #00f5ff)' }}>{tr("Right Click")}</td>
              <td style={{ padding: '0.7rem 0.85rem' }}>{tr("5 – 8 CPS")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#10ac84' }}>{tr("9 / 10 (High)")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#10ac84' }}>{tr("Low")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#10ac84' }}>{tr("100% Allowed")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted, #9ca3af)' }}>{tr("Fast-bridging, FPS ADS, MOBA kiting")}</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <td style={{ padding: '0.7rem 0.85rem', fontWeight: 700, color: 'var(--neon-orange, #ff9f43)' }}>{tr("Jitter Click")}</td>
              <td style={{ padding: '0.7rem 0.85rem' }}>{tr("10 – 14 CPS")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#ff9f43' }}>{tr("5 / 10 (Difficult)")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#ff3838' }}>{tr("High (RSI Risk)")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#10ac84' }}>{tr("100% Allowed")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted, #9ca3af)' }}>{tr("Minecraft 1.8 PvP bursts")}</td>
            </tr>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <td style={{ padding: '0.7rem 0.85rem', fontWeight: 700, color: '#38bdf8' }}>{tr("Butterfly Click")}</td>
              <td style={{ padding: '0.7rem 0.85rem' }}>{tr("15 – 25+ CPS")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#10ac84' }}>{tr("8 / 10 (Good)")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#ff9f43' }}>{tr("Moderate")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#ff9f43' }}>{tr("Watch Click Caps")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted, #9ca3af)' }}>{tr("PvP knockback reduction, combos")}</td>
            </tr>
            <tr>
              <td style={{ padding: '0.7rem 0.85rem', fontWeight: 700, color: '#ff3838' }}>{tr("Drag Click")}</td>
              <td style={{ padding: '0.7rem 0.85rem' }}>{tr("25 – 60+ CPS")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#ff3838' }}>{tr("2 / 10 (Very Poor)")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#10ac84' }}>{tr("Low - Moderate")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: '#ff3838' }}>{tr("Restricted / Banned")}</td>
              <td style={{ padding: '0.7rem 0.85rem', color: 'var(--text-muted, #9ca3af)' }}>{tr("God-bridging, Breezily bridging")}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 style={h2Style}>{tr("CPS in Gaming")}</h2>
      <p style={pStyle}>
        {tr("In ")}<strong>{tr("Minecraft 1.8 PvP")}</strong>{tr(", higher CPS means more knockback and hit registration. Practice on")}{' '}
        <ArticleLink href="https://minemen.club/">{tr("Minemen Club")}</ArticleLink>,{' '}
        <ArticleLink href="https://hypixel.net/">{tr("Hypixel")}</ArticleLink>{tr(", or")}{' '}
        <ArticleLink href="https://donutsmp.net/">{tr("DonutSMP")}</ArticleLink>{tr(".\n        In ")}<strong>{tr("FPS games")}</strong> {tr("(Valorant, PUBG, CS2), 7–10 CPS maximizes semi-auto fire rate.\n        In ")}<strong>{tr("MOBAs")}</strong>{tr(", faster clicking improves last-hits and APM. Right click speed affects\n        ADS, blocking, and movement commands across all genres.\n      ")}</p>

      <h2 style={h2Style}>{tr("How to Improve Your CPS")}</h2>
      <ul style={ulStyle}>
        <li><strong>{tr("Sprint intervals:")}</strong> {tr("10 × 1-second max-effort tests with 30-second rest periods.")}</li>
        <li><strong>{tr("Grip:")}</strong> {tr("Claw or fingertip grip is faster than palm grip for most players.")}</li>
        <li><strong>{tr("Hardware:")}</strong> {tr("Lightweight mice (&lt;80g) with optical switches and 1000 Hz polling remove mechanical bottlenecks.")}</li>
        <li><strong>{tr("Warm up:")}</strong> {tr("60 seconds of gentle finger taps before testing noticeably improves results.")}</li>
        <li><strong>{tr("Recovery:")}</strong> {tr("Stop if you feel forearm pain. Consistent injury-free practice delivers the best long-term gains.")}</li>
      </ul>

      <h2 style={h2Style}>{tr("Resources &amp; Practice Servers")}</h2>
      <ul style={ulStyle}>
        <li><ArticleLink href="https://www.lunarclient.com/tools/kohi-click-test">{tr("Lunar Client — Kohi Click Test")}</ArticleLink> {tr("— the original Minecraft CPS benchmark")}</li>
        <li><ArticleLink href="https://minemen.club/">{tr("Minemen Club")}</ArticleLink> {tr("— leading Minecraft practice PvP server")}</li>
        <li><ArticleLink href="https://donutsmp.net/">{tr("DonutSMP")}</ArticleLink> {tr("— Dr Donut's hardcore survival PvP (35,000 players)")}</li>
        <li><ArticleLink href="https://mcpvp.com/">{tr("McPvP / McTiers")}</ArticleLink> {tr("— ranked competitive Minecraft PvP")}</li>
        <li><ArticleLink href="https://na.badlion.net/">{tr("Badlion Network")}</ArticleLink> {tr("— ArenaPvP and UHC with strict anti-cheat")}</li>
        <li><ArticleLink href="https://hypixel.net/">{tr("Hypixel")}</ArticleLink> {tr("— world's largest Minecraft server")}</li>
        <li><ArticleLink href="https://minecraft.wiki/w/Melee_attack">{tr("Minecraft Wiki — Melee Attack")}</ArticleLink> {tr("— how CPS translates to combat advantage")}</li>
        <li><ArticleLink href="https://playvalorant.com/en-us/">{tr("Valorant")}</ArticleLink> {tr("&amp; ")}<ArticleLink href="https://pubg.com/en">{tr("PUBG")}</ArticleLink> {tr("— official weapon stats and patch notes")}</li>
      </ul>

      <h2 style={h2Style}>{tr("More Free Tests on FixedAim")}</h2>
      <p style={pStyle}>
        <a href={localeHref("/reaction-time")} style={{color:'var(--neon-cyan,#00f5ff)',textDecoration:'none',fontWeight:700,borderBottom:'1px dashed rgba(0,245,255,0.4)'}}>{tr("Reaction Time")}</a>{' · '}
        <a href={localeHref("/aim-trainer")} style={{color:'var(--neon-cyan,#00f5ff)',textDecoration:'none',fontWeight:700,borderBottom:'1px dashed rgba(0,245,255,0.4)'}}>{tr("Aim Trainer")}</a>{' · '}
        <a href={localeHref("/mouse-accuracy")} style={{color:'var(--neon-cyan,#00f5ff)',textDecoration:'none',fontWeight:700,borderBottom:'1px dashed rgba(0,245,255,0.4)'}}>{tr("Mouse Accuracy")}</a>{' · '}
        <a href={localeHref("/double-click")} style={{color:'var(--neon-cyan,#00f5ff)',textDecoration:'none',fontWeight:700,borderBottom:'1px dashed rgba(0,245,255,0.4)'}}>{tr("Double Click")}</a>{' · '}
        <a href={localeHref("/scroll-test")} style={{color:'var(--neon-cyan,#00f5ff)',textDecoration:'none',fontWeight:700,borderBottom:'1px dashed rgba(0,245,255,0.4)'}}>{tr("Scroll Speed")}</a>
        {' '} {tr("— all free, no download.\n      ")}</p>

      <div style={{ margin: '2.5rem 0 0', background: 'linear-gradient(135deg, rgba(0,245,255,0.06) 0%, rgba(0,255,136,0.06) 100%)', border: '1px solid rgba(0,245,255,0.2)', borderRadius: '16px', padding: '1.75rem', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontWeight: '900', fontSize: '1.4rem', margin: '0 0 0.4rem' }}>{tr("Ready to Improve Your CPS?")}</h2>
        <p style={{ color: '#2D3436', margin: '0 0 1.1rem', fontSize: '0.9rem' }}>{tr("Free 5-second test — no account, no download, instant results.")}</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ background: 'var(--neon-green, #00ff88)', color: '#000', border: 'none', borderRadius: '10px', padding: '0.65rem 1.75rem', fontWeight: '800', fontSize: '0.95rem', cursor: 'pointer' }}
        >
          {tr("▶ Take the CPS Test Now\n        ")}</button>
      </div>

    </article>
  </>
  );
});
SeoArticle.displayName = 'SeoArticle';


// ─────────────────────────────────────────────
// REAL-TIME CPS GRAPH (SVG-based, zero deps)
// ─────────────────────────────────────────────
const CpsGraph = memo(({ data, duration, clickMode, phase }: { data: GraphPoint[]; duration: number; clickMode: ClickMode; phase: Phase }) => {
  const { tr } = usePageI18n(pageDict);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const svgContainerRef = useRef<HTMLDivElement>(null);

  const W = 900, H = 180;
  const PAD = { top: 20, right: 20, bottom: 32, left: 44 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const lineColor  = clickMode === 'right' ? '#ff9f43' : '#00f5ff';
  const fillColor  = clickMode === 'right' ? 'rgba(255,159,67,0.10)' : 'rgba(0,245,255,0.08)';
  const avgColor   = clickMode === 'right' ? '#b06aff' : '#b06aff';
  const dotColor   = clickMode === 'right' ? '#ff9f43' : '#00ff88';
  const gridColor  = 'rgba(255,255,255,0.05)';
  const labelColor = '#6b7280';

  const maxCps = Math.max(10, ...data.map(d => d.cps));
  const yMax   = Math.ceil(maxCps / 5) * 5;

  const xScale = (t: number): number => PAD.left + (t / duration) * innerW;
  const yScale = (c: number): number => PAD.top + innerH - (c / yMax) * innerH;

  // Average CPS line data
  const avgCps = data.length > 0
    ? data.reduce((s, d) => s + d.cps, 0) / data.length
    : 0;

  // Build polyline points for real-time line
  const points = data.map(d => `${xScale(d.t)},${yScale(d.cps)}`).join(' ');

  // Build fill path
  let fillPath = '';
  if (data.length > 1) {
    const first = data[0];
    const last  = data[data.length - 1];
    fillPath =
      `M${xScale(first.t)},${yScale(0)} ` +
      data.map(d => `L${xScale(d.t)},${yScale(d.cps)}`).join(' ') +
      ` L${xScale(last.t)},${yScale(0)} Z`;
  }

  // Y-axis ticks
  const yTicks = [];
  const yStep = yMax <= 10 ? 2 : yMax <= 20 ? 5 : 10;
  for (let v = 0; v <= yMax; v += yStep) yTicks.push(v);

  // X-axis ticks
  const xTicks = [];
  const xStep = duration <= 5 ? 1 : duration <= 15 ? 5 : duration <= 60 ? 10 : 30;
  for (let t = 0; t <= duration; t += xStep) xTicks.push(t);

  const last = data[data.length - 1];

  // Mouse move → find nearest data point → show tooltip
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (data.length === 0) return;
    if (!svgContainerRef.current) return;
    const rect = svgContainerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    // Convert to SVG coordinate space (viewBox 900px mapped to actual width)
    const scaleX = W / rect.width;
    const svgMouseX = mouseX * scaleX;

    // Find closest data point by x position
    let closest = data[0];
    let minDist = Infinity;
    for (const d of data) {
      const dist = Math.abs(xScale(d.t) - svgMouseX);
      if (dist < minDist) { minDist = dist; closest = d; }
    }

    // Tooltip screen position — clamp so it doesn't overflow
    const tooltipX = Math.min(mouseX, rect.width - 180);
    const tooltipY = e.clientY - rect.top - 80;

    setTooltip({
      x: tooltipX,
      y: tooltipY,
      t: closest.t,
      rtCps: closest.cps,
      avgCps: parseFloat(avgCps.toFixed(3)),
    });
  };

  const handleMouseLeave = () => setTooltip(null);

  return (
    <section style={{
      background: 'var(--bg-card, #1e2235)',
      border: `1px solid ${clickMode === 'right' ? 'rgba(255,159,67,0.3)' : 'rgba(0,245,255,0.2)'}`,
      borderRadius: '16px',
      overflow: 'hidden',
      marginBottom: '1.5rem',
    }} aria-label={tr("Real-time CPS Graph")}>

      {/* Header */}
      <div style={{
        padding: '0.75rem 1.25rem',
        borderBottom: '1px solid var(--border, #2a3047)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontWeight: '700', fontSize: '0.85rem', color: lineColor, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {tr("📈 CPS Graph\n          ")}{phase === 'running' && (
            <span style={{
              fontSize: '0.65rem', fontWeight: '700', padding: '2px 7px',
              borderRadius: '20px', background: 'rgba(0,255,136,0.15)',
              color: '#00ff88', border: '1px solid rgba(0,255,136,0.35)',
              letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>{tr("● LIVE")}</span>
          )}
          {phase === 'done' && (
            <span style={{
              fontSize: '0.65rem', fontWeight: '700', padding: '2px 7px',
              borderRadius: '20px', background: 'rgba(255,159,67,0.12)',
              color: '#ff9f43', border: '1px solid rgba(255,159,67,0.3)',
              letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>{tr("FINAL")}</span>
          )}
          {phase === 'idle' && (
            <span style={{
              fontSize: '0.65rem', fontWeight: '700', padding: '2px 7px',
              borderRadius: '20px', background: 'rgba(255,255,255,0.06)',
              color: '#8395a7', border: '1px solid rgba(255,255,255,0.1)',
              letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>{tr("LAST RUN")}</span>
          )}
        </span>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem', color: '#2D3436' }}>
            <span style={{ display: 'inline-block', width: '20px', height: '3px', background: lineColor, borderRadius: '2px' }} />
            {tr("Real-time CPS\n          ")}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem', color: '#2D3436' }}>
            <span style={{ display: 'inline-block', width: '20px', height: '2px', background: avgColor, borderRadius: '2px', opacity: 0.8 }} />
            {tr("Average CPS\n          ")}</span>
          {last && (
            <span style={{ fontWeight: '800', fontSize: '1rem', color: dotColor, fontVariantNumeric: 'tabular-nums' }}>
              {last.cps} CPS
            </span>
          )}
        </div>
      </div>

      {/* SVG Chart */}
      <div
        ref={svgContainerRef}
        style={{ padding: '0.5rem 0.5rem 0', overflowX: 'auto', position: 'relative', cursor: 'crosshair' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          style={{ display: 'block', minWidth: '280px' }}
          aria-hidden="true"
        >
          {/* Y grid lines */}
          {yTicks.map(v => (
            <g key={v}>
              <line
                x1={PAD.left} y1={yScale(v)}
                x2={PAD.left + innerW} y2={yScale(v)}
                stroke={gridColor} strokeWidth="1"
              />
              <text x={PAD.left - 7} y={yScale(v) + 4}
                textAnchor="end" fontSize="11" fill={labelColor}
              >{v}</text>
            </g>
          ))}

          {/* X axis labels */}
          {xTicks.map(t => (
            <text key={t}
              x={xScale(t)} y={H - 8}
              textAnchor="middle" fontSize="11" fill={labelColor}
            >{t}s</text>
          ))}

          {/* Fill area */}
          {fillPath && <path d={fillPath} fill={fillColor} />}

          {/* Average CPS dashed line */}
          {data.length > 1 && (
            <line
              x1={xScale(data[0].t)} y1={yScale(avgCps)}
              x2={xScale(data[data.length - 1].t)} y2={yScale(avgCps)}
              stroke={avgColor} strokeWidth="1.8"
              strokeDasharray="5,4" opacity="0.75"
            />
          )}

          {/* Real-time line */}
          {data.length > 1 && (
            <polyline
              points={points}
              fill="none"
              stroke={lineColor}
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}

          {/* Hover vertical line */}
          {tooltip && (
            <line
              x1={xScale(tooltip.t)} y1={PAD.top}
              x2={xScale(tooltip.t)} y2={PAD.top + innerH}
              stroke="rgba(255,255,255,0.2)" strokeWidth="1"
              strokeDasharray="3,3"
            />
          )}

          {/* Hover dot on real-time line */}
          {tooltip && (() => {
            const pt = data.find(d => d.t === tooltip.t) || data[data.length - 1];
            return (
              <>
                <circle cx={xScale(pt.t)} cy={yScale(pt.cps)} r="5" fill={lineColor} />
                <circle cx={xScale(pt.t)} cy={yScale(pt.cps)} r="9"
                  fill="none" stroke={lineColor} strokeWidth="1.5" opacity="0.35" />
                {/* Dot on average line */}
                <circle cx={xScale(pt.t)} cy={yScale(avgCps)} r="4" fill={avgColor} opacity="0.8" />
              </>
            );
          })()}

          {/* Live dot (when no hover) */}
          {!tooltip && last && (
            <>
              <circle cx={xScale(last.t)} cy={yScale(last.cps)} r="5" fill={dotColor} />
              <circle cx={xScale(last.t)} cy={yScale(last.cps)} r="9"
                fill="none" stroke={dotColor} strokeWidth="1.5" opacity="0.4" />
            </>
          )}

          {/* Axis borders */}
          <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={PAD.top + innerH}
            stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <line x1={PAD.left} y1={PAD.top + innerH} x2={PAD.left + innerW} y2={PAD.top + innerH}
            stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        </svg>

        {/* Tooltip */}
        {tooltip && (
          <div style={{
            position: 'absolute',
            left: tooltip.x,
            top: Math.max(4, tooltip.y),
            background: '#0d1117',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '10px',
            padding: '8px 12px',
            pointerEvents: 'none',
            zIndex: 10,
            minWidth: '170px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
          }}>
            <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#fff', marginBottom: '6px', fontVariantNumeric: 'tabular-nums' }}>
              {tooltip.t}s
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.8rem', color: '#2D3436', marginBottom: '4px' }}>
              <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '3px', background: lineColor, flexShrink: 0 }} />
              {tr("Real-time CPS: ")}<strong style={{ color: '#fff', marginLeft: 'auto', fontVariantNumeric: 'tabular-nums' }}>{tooltip.rtCps}</strong>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.8rem', color: '#2D3436' }}>
              <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '3px', background: avgColor, flexShrink: 0 }} />
              {tr("Average CPS: ")}<strong style={{ color: '#fff', marginLeft: 'auto', fontVariantNumeric: 'tabular-nums' }}>{tooltip.avgCps}</strong>
            </div>
          </div>
        )}
      </div>
    </section>
  );
});
CpsGraph.displayName = 'CpsGraph';

// ─────────────────────────────────────────────
// MAIN PAGE COMPONENT
// ─────────────────────────────────────────────
export default function CPSTestPage() {
  const { tr } = usePageI18n(pageDict);
  const { localeHref } = useLang();
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const areaRef = useRef<HTMLDivElement>(null);

  const toggleFullscreen = useCallback((): void => {
    if (!document.fullscreenElement) {
      const el = areaRef.current;
      if (!el) return;
      el.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const [duration, setDuration] = useState<number>(5);
  const [customTime, setCustomTime] = useState<string>(''); 
  const [phase, setPhase] = useState<Phase>('idle');
  const [showModal, setShowModal] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const [clicks, setClicks] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(5);
  const [cps, setCps] = useState<number>(0);
  const [maxCps, setMaxCps] = useState<number>(0);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const [graphData, setGraphData] = useState<GraphPoint[]>([]);
  const graphRef = useRef<GraphPoint[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 🖱️ Click Mode: 'left' or 'right'
  const [clickMode, setClickMode] = useState<ClickMode>('left');
  const clickModeRef = useRef<ClickMode>('left');

  // 🛡️ Anti-Cheat Security Layer States & Refs
  const [isBot, setIsBot] = useState<boolean>(false);
  const botTriggers = useRef<number>(0);

  // 🔊 Audio configuration state and references
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const soundEnabledRef = useRef<boolean>(soundEnabled);
  const audioContextRef = useRef<AudioContext | null>(null);

  const startTime = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const clickEvents = useRef<ClickEvent[]>([]);
  const rippleId = useRef<number>(0);
  const phaseRef = useRef<Phase>('idle');
  const durationRef = useRef<number>(duration);
  const lastEndTimeRef = useRef<number>(0);
  
  // ⚡ CRITICAL BUG FIX: Track the absolute total clicks of the test in a mutable ref.
  const totalClicksRef = useRef<number>(0);

  useEffect(() => { durationRef.current = duration; }, [duration]);
  useEffect(() => { soundEnabledRef.current = soundEnabled; }, [soundEnabled]);
  useEffect(() => { clickModeRef.current = clickMode; }, [clickMode]);

  // Audio Initializer to resume or create browser AudioContext
  const initAudio = (): void => {
    if (typeof window === 'undefined') return;
    if (!audioContextRef.current) {
      const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        audioContextRef.current = new AudioContextClass();
      }
    }
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
  };

  // SOUND GENERATION: Web Audio API Oscillator synthesizer for lightweight, local zero-asset sounds
  const playSound = (type: 'click' | 'complete'): void => {
    if (!soundEnabledRef.current || !audioContextRef.current) return;
    
    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    const now = ctx.currentTime;

    if (type === 'click') {
      const playTone = (freq: number, startDelay: number, durationSec: number): void => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + startDelay);
        
        gain.gain.setValueAtTime(0, now + startDelay);
        gain.gain.linearRampToValueAtTime(0.04, now + startDelay + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + startDelay + durationSec);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + startDelay);
        osc.stop(now + startDelay + durationSec);
      };

      playTone(987.77, 0, 0.06);
      playTone(1318.51, 0.05, 0.15);
    } else if (type === 'complete') {
      const playTone = (freq: number, startDelay: number, durationSec: number): void => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + startDelay);
        
        gain.gain.setValueAtTime(0, now + startDelay);
        gain.gain.linearRampToValueAtTime(0.12, now + startDelay + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + startDelay + durationSec);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + startDelay);
        osc.stop(now + startDelay + durationSec);
      };

      playTone(523.25, 0, 0.15);
      playTone(659.25, 0.08, 0.15);
      playTone(783.99, 0.16, 0.15);
      playTone(1046.50, 0.24, 0.30);
    }
  };

  const recordClick = (): void => {
    const now = performance.now();
    
    clickEvents.current = clickEvents.current.filter(e => now - e.time < 1200);

    if (clickEvents.current.length > 0) {
      const lastClickTime = clickEvents.current[clickEvents.current.length - 1].time;
      const interval = now - lastClickTime;

      if (interval < 15) {
        botTriggers.current += 1;
      } else {
        botTriggers.current = Math.max(0, botTriggers.current - 1);
      }

      const elapsed = (performance.now() - startTime.current) / 1000;
      const currentAvgCps = elapsed > 0.5 ? (totalClicksRef.current / elapsed) : 0;
      if (botTriggers.current >= 15 && currentAvgCps > 30) {
        setIsBot(true);
        phaseRef.current = 'done';
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setPhase('done');
        setShowModal(true);
        lastEndTimeRef.current = Date.now();
        playSound('complete');
        return;
      }
    }

    clickEvents.current.push({ time: now });
    totalClicksRef.current += 1;
    setClicks(prev => prev + 1);
  };

  const endTest = useCallback(() => {
    if (phaseRef.current !== 'running') return;
    phaseRef.current = 'done';

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const dur: number = durationRef.current;
    const totalClicks: number = totalClicksRef.current;
    const finalCps = parseFloat((totalClicks / dur).toFixed(2));
    
    setCps(finalCps);
    setClicks(totalClicks);
    setPhase('done');
    setShowModal(true);
    setTimeLeft(0);
    lastEndTimeRef.current = Date.now();
    
    playSound('complete');
    
    if (botTriggers.current < 15) {
      setHistory((prev: HistoryItem[]) => [{ cps: finalCps, clicks: totalClicks, duration: dur }, ...prev.slice(0, 9)]);
    }
  }, []);

  const startTest = useCallback(() => {
    if (phaseRef.current === 'running') return;
    phaseRef.current = 'running';

    const dur = durationRef.current;
    setShowModal(false);
    setPhase('running');
    setClicks(0);
    setCps(0);
    setMaxCps(0);
    setTimeLeft(dur);
    setIsBot(false);
    botTriggers.current = 0;
    clickEvents.current = [];
    totalClicksRef.current = 0;
    graphRef.current = [];
    setGraphData([]);
    startTime.current = performance.now();

    let tickCount: number = 0;
    timerRef.current = setInterval(() => {
      const elapsed = (performance.now() - startTime.current) / 1000;
      const remaining = Math.max(0, dur - elapsed);
      setTimeLeft(remaining);

      const now = performance.now();
      const recent = clickEvents.current.filter(e => now - e.time < 1000);
      const liveCps = recent.length;
      setCps(liveCps);
      setMaxCps(prev => Math.max(prev, liveCps));

      // Push a graph point every 4 ticks (~200ms)
      tickCount++;
      if (tickCount % 4 === 0) {
        const point: GraphPoint = { t: parseFloat(elapsed.toFixed(1)), cps: liveCps };
        graphRef.current = [...graphRef.current, point];
        setGraphData(graphRef.current);
      }

      if (remaining <= 0) endTest();
    }, 50);
  }, [endTest]);

  const resetTest = useCallback(() => {
    phaseRef.current = 'idle';
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setShowModal(false);
    setPhase('idle');
    setClicks(0);
    setCps(0);
    setMaxCps(0);
    setIsBot(false);
    botTriggers.current = 0;
    totalClicksRef.current = 0;
    setTimeLeft(durationRef.current);
    clickEvents.current = [];
    // NOTE: graph data intentionally NOT cleared here — persists until next test starts
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
    phaseRef.current = 'idle';
    setPhase('idle');
    setTimeLeft(durationRef.current);
  }, []);

  const handleCustomTimeSet = (): void => {
    const time = parseInt(customTime);
    if (isNaN(time) || time <= 0) {
      return;
    }
    const validatedTime = Math.min(time, 300);
    setDuration(validatedTime);
    durationRef.current = validatedTime;
    resetTest();
    setTimeLeft(validatedTime);
    setCustomTime(validatedTime.toString());
  };

  const lastTouchTime = useRef<number>(0);

  const spawnRipple = (x: number, y: number, color: string) => {
    const id = ++rippleId.current;
    setRipples(prev => {
      const next: RippleItem[] = [...prev, { id, x, y, color }];
      if (next.length > 25) return next.slice(next.length - 25);
      return next;
    });
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 650);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (Date.now() - lastTouchTime.current < 400) return;
    if (e.detail === 0) return;
    if (clickModeRef.current === 'right') return;

    initAudio();

    if (phaseRef.current === 'idle') {
      startTest();
      recordClick();
      playSound('click');
    } else if (phaseRef.current === 'running') {
      recordClick();
      playSound('click');
    } else {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    spawnRipple(e.clientX - rect.left, e.clientY - rect.top, '#00f5ff');
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>): void => {
    lastTouchTime.current = Date.now();
    if (clickModeRef.current === 'right') return;

    initAudio();

    if (phaseRef.current === 'idle') {
      startTest();
      recordClick();
      playSound('click');
    } else if (phaseRef.current === 'running') {
      recordClick();
      playSound('click');
    } else {
      return;
    }

    const touch = e.touches[0];
    if (touch) {
      const rect = e.currentTarget.getBoundingClientRect();
      spawnRipple(touch.clientX - rect.left, touch.clientY - rect.top, '#00f5ff');
    }
  };

  // RIGHT CLICK handler — prevents context menu and records click in right mode
  const handleRightClick = (e: React.MouseEvent<HTMLDivElement>): void => {
    e.preventDefault(); // Always block context menu on the click area
    if (clickModeRef.current !== 'right') return;

    initAudio();

    if (phaseRef.current === 'idle') {
      startTest();
      recordClick();
      playSound('click');
    } else if (phaseRef.current === 'running') {
      recordClick();
      playSound('click');
    } else {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    spawnRipple(e.clientX - rect.left, e.clientY - rect.top, '#ff9f43');
  };

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') closeModal();
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [showModal]);

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  const progress: number = phase === 'running' ? ((duration - timeLeft) / duration) * 100 : phase === 'done' ? 100 : 0;
  
  const finalCpsValue: number = (phase === 'done' || showModal) ? parseFloat((clicks / duration).toFixed(2)) : cps;
  
  const finalRating: (RatingResult & { stars: number }) | null = (phase === 'done' || showModal) ? (isBot ? {
    label: 'Bot Detected',
    emoji: '🚫',
    color: 'var(--neon-red, #ff3838)',
    stars: 0,
    desc: '"Software Macro or Auto-clicker emulation detected! Play fair to test your authentic biological human reflex limits."'
  } : getRating(finalCpsValue)) : null;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* ── HEADER ── */}
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div className="section-label" style={{ fontSize: '0.85rem', color: 'var(--neon-cyan, #00f5ff)', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 'bold' }}>{tr("CPS Test")}</div>
        <h1 className="tool-title" style={{ fontSize: '2.5rem', fontWeight: '900', margin: '0.5rem 0 0.2rem', color: '#fff' }}>{tr("CPS Test — Free Click Speed Test &amp; CPS Counter Online")}</h1>
        <p className="tool-subtitle" style={{ color: 'var(--text-secondary, #94a3b8)', fontSize: '1rem', margin: '0' }}>{tr("Free ")}<strong style={{color:'#fff'}}>{tr("CPS Test")}</strong> {tr("— measure your ")}<strong style={{color:'#fff'}}>{tr("clicks per second")}</strong> {tr("with left &amp; right click modes. Kohi click test, jitter click test, drag click test, butterfly click — all in one ")}<strong style={{color:'#fff'}}>{tr("click speed tester")}</strong>{tr(". No download required.")}</p>
      </header>

      {/* ── DURATION SELECTOR & CONTROLS ── */}
      <nav
        aria-label={tr("Test Duration and Audio Selector")}
        className="cps-duration-row"
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap',
          marginBottom: '2rem',
          alignItems: 'center',
        }}
      >
        {DURATIONS.map(d => (
          <button
            key={d}
            className="cps-duration-btn"
            onClick={() => { setDuration(d); durationRef.current = d; resetTest(); setTimeLeft(d); setCustomTime(''); }}
            disabled={phase === 'running'}
            style={{
              padding: '0.4rem 1rem', borderRadius: '8px',
              border: duration === d && !customTime ? '1px solid var(--neon-green, #00ff88)' : '1px solid var(--border, #2a3047)',
              background: duration === d && !customTime ? 'rgba(0,255,136,0.15)' : 'var(--bg-card, #1e2235)',
              color: duration === d && !customTime ? 'var(--neon-green, #00ff88)' : 'var(--text-secondary, #cbd5e1)',
              fontWeight: '700', cursor: phase === 'running' ? 'not-allowed' : 'pointer',
              fontSize: '0.85rem', transition: 'all 0.2s',
            }}
          >{d}s</button>
        ))}

        {/* Custom time */}
        <div
          className="cps-custom-wrap"
          style={{ 
            display: 'flex', alignItems: 'center', gap: '0.3rem', 
            background: 'var(--bg-card, #1e2235)', border: '1px solid var(--border, #2a3047)', 
            borderRadius: '8px', padding: '0.2rem 0.2rem 0.2rem 0.6rem',
          }}
        >
          <label htmlFor="custom-sec-input" style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #cbd5e1)', fontWeight: '600' }}>{tr("Custom:")}</label>
          <input 
            id="custom-sec-input"
            type="number" 
            value={customTime}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomTime(e.target.value)}
            disabled={phase === 'running'}
            placeholder={tr("sec")}
            min="1"
            max="300"
            style={{ 
              width: '50px', background: 'transparent', border: 'none', 
              color: 'var(--neon-cyan, #00f5ff)', fontWeight: '700', outline: 'none', 
              textAlign: 'center', fontSize: '0.85rem',
            }}
          />
          <button 
            onClick={handleCustomTimeSet}
            disabled={phase === 'running' || !customTime}
            style={{
              padding: '0.3rem 0.8rem', borderRadius: '6px',
              background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.3)',
              color: 'var(--neon-cyan, #00f5ff)', fontWeight: '700', cursor: phase === 'running' || !customTime ? 'not-allowed' : 'pointer',
              fontSize: '0.8rem', transition: 'all 0.2s',
            }}
          >{tr("Set")}</button>
        </div>

        {/* Audio Toggle Control Button */}
        <button
          onClick={() => {
            initAudio();
            setSoundEnabled(prev => !prev);
          }}
          aria-label={soundEnabled ? "Mute sound effects" : "Unmute sound effects"}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.4rem',
            background: soundEnabled ? 'rgba(0, 245, 255, 0.1)' : 'var(--bg-card, #1e2235)', 
            border: soundEnabled ? '1px solid rgba(0, 245, 255, 0.3)' : '1px solid var(--border, #2a3047)',
            borderRadius: '8px', padding: '0.4rem 0.8rem',
            cursor: 'pointer', transition: 'all 0.2s',
            color: soundEnabled ? 'var(--neon-cyan, #00f5ff)' : 'var(--text-muted, #8395a7)',
            fontWeight: '700', fontSize: '0.85rem',
            height: '34px',
          }}
        >
          <span>{soundEnabled ? tr("🔊 Sound: On") : tr("🔇 Sound: Off")}</span>
        </button>

        {/* ── CLICK MODE TOGGLE ── */}
        <div
          style={{
            display: 'flex', alignItems: 'center',
            background: 'var(--bg-card, #1e2235)',
            border: '1px solid var(--border, #2a3047)',
            borderRadius: '8px', overflow: 'hidden',
            height: '34px',
          }}
        >
          {[
            { mode: 'left' as ClickMode,  label: '🖱️ Left',  activeColor: 'rgba(0,255,136,0.15)', activeBorder: '#00ff88', activeText: '#00ff88' },
            { mode: 'right' as ClickMode, label: '🖱️ Right', activeColor: 'rgba(255,159,67,0.15)', activeBorder: '#ff9f43', activeText: '#ff9f43' },
          ].map(({ mode, label, activeColor, activeText }: { mode: ClickMode; label: string; activeColor: string; activeText: string }) => (
            <button
              key={mode}
              onClick={() => {
                if (phase === 'running') return;
                setClickMode(mode);
                clickModeRef.current = mode;
                resetTest();
              }}
              disabled={phase === 'running'}
              title={mode === 'right' ? 'Right Click Test Mode' : 'Left Click Test Mode'}
              style={{
                padding: '0 0.9rem',
                height: '100%',
                border: 'none',
                background: clickMode === mode ? activeColor : 'transparent',
                color: clickMode === mode ? activeText : 'var(--text-muted, #8395a7)',
                fontWeight: '700', fontSize: '0.8rem',
                cursor: phase === 'running' ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                borderRight: mode === 'left' ? '1px solid var(--border, #2a3047)' : 'none',
                whiteSpace: 'nowrap',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── STATS CARDS ── */}
      <section
        className="cps-stats-grid"
        aria-label={tr("Live Test Results")}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}
      >
        {[
          { value: phase === 'done' ? finalCpsValue.toFixed(2) : (phase === 'idle' ? '0.00' : typeof cps === 'number' && cps % 1 !== 0 ? cps.toFixed(2) : cps), label: 'CPS (Clicks/Sec)', color: 'var(--neon-cyan, #00f5ff)' },
          { value: clicks, label: 'Total Clicks', color: 'var(--neon-green, #00ff88)' },
          { value: timeLeft.toFixed(1), label: 'Seconds Left', color: 'var(--neon-orange, #ff9f43)' },
        ].map(s => (
          <StatCard key={s.label} value={s.value} label={s.label} color={s.color} />
        ))}
      </section>

      {/* ── PROGRESS BAR ── */}
      <div className="progress-bar" style={{ marginBottom: '1.5rem', background: '#252b43', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
        <div className="progress-fill" style={{ width: `${progress}%`, background: 'var(--neon-green, #00ff88)', height: '100%', transition: 'width 0.05s linear' }} />
      </div>

      {/* ── CLICK AREA ── */}
      <div
        ref={areaRef}
        role="button"
        tabIndex={0}
        aria-label={tr("Click area to start CPS test")}
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        onContextMenu={handleRightClick}
        onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => { if (e.key === 'Enter' || e.key === ' ') handleClick(e as unknown as React.MouseEvent<HTMLDivElement>); }}
        className={`cps-click-area ${phase === 'running' ? 'running' : ''}`}
        style={{
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
          minHeight: '260px',
          height: isFullscreen ? '100vh' : undefined,
          borderRadius: 0,
          border: '3px solid #000000',
          boxShadow: phase === 'running' ? '6px 6px 0 0 #000000' : '5px 5px 0 0 #000000',
          cursor: phase === 'done' ? 'default' : 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', gap: '0.85rem', userSelect: 'none',
          transition: 'transform 0.1s ease, box-shadow 0.1s ease', 
          marginBottom: phase === 'running' ? '1rem' : '1.5rem',
        }}
      >
        <button
          onClick={(e) => { e.stopPropagation(); toggleFullscreen(); }}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            zIndex: 50,
            background: '#FFE033',
            border: '2px solid #000000',
            boxShadow: '2px 2px 0 0 #000000',
            padding: '0.5rem',
            color: '#000000',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'transform 0.1s ease',
          }}
          title={tr("Toggle Fullscreen")}
        >
          {isFullscreen ? <Minimize2 size={20} color="#000000" /> : <Maximize2 size={20} color="#000000" />}
        </button>

        {ripples.map(r => {
          const rc = r.color || '#FFE033';
          return (
            <React.Fragment key={r.id}>
              {/* Smooth Expanding Ripple Wave */}
              <span style={{
                position: 'absolute',
                left: r.x,
                top: r.y,
                width: '260px',
                height: '260px',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${rc}99 0%, ${rc}33 50%, transparent 70%)`,
                transform: 'translate(-50%, -50%) scale(0)',
                animation: 'cpsRippleAnim 0.6s cubic-bezier(0.1, 0.85, 0.25, 1) forwards',
                pointerEvents: 'none',
                willChange: 'transform, opacity',
                zIndex: 2,
              }} />
              {/* Smooth Expanding Shockwave Ring */}
              <span style={{
                position: 'absolute',
                left: r.x,
                top: r.y,
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                border: `3px solid ${rc}`,
                transform: 'translate(-50%, -50%) scale(0.1)',
                animation: 'cpsRingAnim 0.55s cubic-bezier(0.15, 0.9, 0.3, 1) forwards',
                pointerEvents: 'none',
                willChange: 'transform, opacity',
                zIndex: 2,
              }} />
              {/* Floating +1 click badge (cpstest.org style) */}
              <span style={{
                position: 'absolute',
                left: r.x,
                top: r.y,
                fontSize: '1.15rem',
                fontWeight: 900,
                color: rc,
                textShadow: '0 2px 4px rgba(0,0,0,0.6)',
                transform: 'translate(-50%, 0)',
                animation: 'cpsFloatUp 0.55s ease-out forwards',
                pointerEvents: 'none',
                userSelect: 'none',
                zIndex: 3,
              }}>
                +1
              </span>
            </React.Fragment>
          );
        })}

        {phase === 'idle' && (
          <>
            <span style={{ fontSize: '3.2rem' }}>🖱️</span>
            <span className="cps-click-prompt" style={{ fontSize: '1.6rem', fontWeight: 900, textTransform: 'uppercase' }}>{tr("Click to Start!")}</span>
            <span className="cps-click-sub" style={{ fontSize: '0.95rem', fontWeight: 700 }}>{tr("Click anywhere in this area to begin the test")}</span>
          </>
        )}
        {phase === 'running' && (
          <>
            <span className="cps-click-counter" style={{ fontSize: '4.8rem', fontWeight: 900, fontVariantNumeric: 'tabular-nums', zIndex: 10, lineHeight: 1 }}>{clicks}</span>
            <span className="cps-click-prompt" style={{ fontSize: '1.2rem', fontWeight: 900, textTransform: 'uppercase', zIndex: 10 }}>{tr("Keep clicking! 🔥")}</span>
            <span style={{ color: '#D63031', fontWeight: 900, fontSize: '1rem', zIndex: 10 }}>{timeLeft.toFixed(1)}{tr("s remaining")}</span>
          </>
        )}
        {phase === 'done' && (
          <>
            <span style={{ fontSize: '3rem' }}>🏁</span>
            <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#D63031', textTransform: 'uppercase' }}>{tr("Test Complete!")}</span>
          </>
        )}

      </div>

      {/* ── RESULT MODAL (Portal to body: immune to parent transform & overflow) ── */}
      {mounted && showModal && finalRating && createPortal(
        <>
          {/* Backdrop */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              closeModal();
            }}
            aria-hidden="true"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(0, 0, 0, 0.75)',
              backdropFilter: 'blur(3px)',
              WebkitBackdropFilter: 'blur(3px)',
              zIndex: 99999,
              animation: 'fadeIn 0.2s ease-out forwards',
              cursor: 'pointer',
            }}
          />

          {/* Modal Box */}
          <div
            className="cps-modal-inner"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '95%',
              maxWidth: '540px',
              maxHeight: '90vh',
              overflowY: 'auto',
              border: '3px solid #000000',
              borderRadius: '0px',
              boxShadow: '8px 8px 0 0 #000000',
              padding: '2rem 1.75rem',
              textAlign: 'center',
              zIndex: 100000,
              animation: 'modalPopIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
            }}
          >
            {/* Close button [X] */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeModal();
              }}
              aria-label={tr("Close modal")}
              style={{
                position: 'absolute',
                top: '0.75rem',
                right: '0.75rem',
                background: '#FFE033',
                border: '2px solid #000000',
                boxShadow: '2px 2px 0 0 #000000',
                color: '#000000',
                width: '32px',
                height: '32px',
                borderRadius: '0px',
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ✕
            </button>

            <div
              className="cps-modal-split"
              style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '1.25rem', alignItems: 'center', minHeight: '130px', marginBottom: '1.25rem' }}
            >
              <div
                className="cps-modal-left"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRight: '2px solid #000000', paddingRight: '1rem', height: '100%' }}
              >
                <span
                  className="cps-modal-emoji"
                  style={{ fontSize: '4.5rem', lineHeight: '1' }}
                >{finalRating.emoji}</span>
              </div>
              <div style={{ textAlign: 'left' }}>
                <div id="modal-title" className="cps-modal-sub" style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 800 }}>{tr("YOUR RANK IS")}</div>
                <div
                  className="cps-modal-rank"
                  style={{ fontSize: '2.4rem', fontWeight: 900, color: finalRating.color, textTransform: 'uppercase', margin: '0.1rem 0', lineHeight: 1.1 }}
                >{tr(finalRating.label)}!</div>
                <div style={{ display: 'flex', gap: '3px', marginBottom: '0.5rem' }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} style={{ fontSize: '1.2rem', color: i < finalRating.stars ? '#F59E0B' : '#D1D5DB' }}>★</span>
                  ))}
                </div>
                <div className="cps-modal-speed-text" style={{ fontSize: '0.92rem', fontWeight: 700 }}>
                  {tr("You clicked with a speed of ")}<strong className="cps-score-num" style={{ fontSize: '1.4rem', fontVariantNumeric: 'tabular-nums', fontWeight: 900, margin: '0 4px' }}>{finalCpsValue}</strong> CPS
                </div>
              </div>
            </div>

            <div className="cps-modal-quote" style={{ padding: '0.85rem 1rem', border: '2px solid #000000', borderLeft: `5px solid ${finalRating.color}`, fontStyle: 'italic', fontSize: '0.88rem', fontWeight: 600, textAlign: 'left', marginBottom: '1.25rem', lineHeight: '1.5' }}>
              "{tr(finalRating.desc)}"
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.65rem', marginBottom: '1.5rem' }}>
              {[
                { value: clicks, label: 'Total Clicks' },
                { value: maxCps, label: 'Peak (1s)' },
                { value: `${duration}s`, label: 'Duration' },
              ].map(s => (
                <div key={s.label} className="cps-modal-stat-card" style={{ border: '2px solid #000000', padding: '0.65rem 0.25rem' }}>
                  <div className="cps-modal-stat-val" style={{ fontSize: '1.3rem', fontWeight: 900 }}>{s.value}</div>
                  <div className="cps-modal-stat-lbl" style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px', fontWeight: 800 }}>{tr(s.label)}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  resetTest();
                }}
                className="btn"
                style={{ padding: '0.65rem 1.2rem', fontSize: '0.9rem', flex: 1, maxWidth: '160px', height: '42px', border: '2px solid #000000', boxShadow: '3px 3px 0 0 #000000', cursor: 'pointer', background: '#FFFFFF', color: '#000000', fontWeight: 800, textTransform: 'uppercase' }}
              >
                {tr("🔄 Reset\n              ")}</button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  resetTest();
                  setTimeout(() => {
                    startTest();
                  }, 50);
                }}
                className="btn"
                style={{ padding: '0.65rem 1.2rem', fontSize: '0.9rem', flex: 1, maxWidth: '160px', height: '42px', border: '2px solid #000000', boxShadow: '3px 3px 0 0 #000000', cursor: 'pointer', backgroundColor: '#55EFC4', color: '#000000', fontWeight: 900, textTransform: 'uppercase' }}
              >
                {tr("▶ Try Again\n              ")}</button>
            </div>
          </div>
        </>,
        document.body
      )}

      {/* ── RESET BUTTON (while running) ── */}
      {phase === 'running' && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', animation: 'fadeIn 0.3s ease-in' }}>
          <button
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => { e.stopPropagation(); resetTest(); }}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: '#1e2235', border: '1px solid #2a3047',
              color: '#ffffff', padding: '0.6rem 1.25rem',
              borderRadius: '8px', cursor: 'pointer',
              fontSize: '0.95rem', fontWeight: '600',
              transition: 'all 0.2s ease',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            <div style={{
              background: '#3b82f6', color: 'white',
              borderRadius: '4px', width: '22px', height: '22px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                <path d="M3 3v5h5"></path>
              </svg>
            </div>
            {tr("Reset\n          ")}</button>
        </div>
      )}

      {/* ── REAL-TIME GRAPH ── */}
      {graphData.length > 0 && (
        <CpsGraph data={graphData} duration={duration} clickMode={clickMode} phase={phase} />
      )}

      {/* ── SESSION HISTORY ── */}
      {history.length > 0 && <SessionHistory history={history} />}

      {/* ── MORE TOOLS GRID ── */}
      <section aria-label={tr("More Tools")} style={{ marginTop: '3rem', marginBottom: '2.5rem' }}>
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
          {[
            { label: 'Typing Test',      href: '/typing-test',    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M8 15h8M7 11h2m3 0h2m3 0h-1"/></svg> },
            { label: 'Reaction Time',    href: '/reaction-time',  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
            { label: 'Aim Trainer',      href: '/aim-trainer',    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg> },
            { label: 'Spacebar Counter', href: '/spacebar',       icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><rect x="2" y="8" width="20" height="12" rx="2"/><path d="M7 17h10"/></svg> },
            { label: 'Scroll Test',      href: '/scroll-test',    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="10"/><line x1="12" y1="14" x2="12" y2="16"/><path d="M9 11l3-3 3 3"/><path d="M9 13l3 3 3-3"/></svg> },
            { label: 'Double Click',     href: '/double-click',   icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M12 2a7 7 0 0 1 7 7v6a7 7 0 0 1-14 0V9a7 7 0 0 1 7-7z"/><line x1="12" y1="6" x2="12" y2="10"/></svg> },
            { label: '3D Aim Trainer', href: '/3d-aim-trainer',    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><circle cx="12" cy="12" r="3"/><path d="M3 12h3m12 0h3M12 3v3m0 12v3"/><circle cx="12" cy="12" r="8" opacity=".4"/></svg> },
            { label: 'Mouse Accuracy',   href: '/mouse-accuracy', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M12 2a7 7 0 0 1 7 7v6a7 7 0 0 1-14 0V9a7 7 0 0 1 7-7z"/><path d="M12 2v10"/></svg> },
            { label: 'Key Visualizer',   href: '/key-visualizer', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h1m4 0h1m4 0h1M6 13h1m4 0h1m4 0h1"/></svg> },
            { label: 'F1 Reaction',      href: '/f1-reaction',    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> },
            { label: 'Space Defense',    href: '/space-defense',  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> },
            { label: 'Voyager Game',     href: '/voyager-game',   icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M12 2L8 10H2l5 4-2 8 7-4 7 4-2-8 5-4h-6z"/></svg> },
            { label: 'Space Waves', href: '/space-waves', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M2 12h4l3-9 5 18 3-9h5"/></svg> },
            { label: 'CPS Rush',         href: '/cps-rush',       icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M12 2a7 7 0 0 1 7 7v6a7 7 0 0 1-14 0V9a7 7 0 0 1 7-7z"/><path d="M12 12v-4"/><circle cx="12" cy="14" r="1" fill="currentColor"/></svg> },
            { label: 'Accuracy Test',    href: '/accuracy',       icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> },
          ].map(({ label, href, icon }) => (
            <a
              key={href}
              href={href}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', gap: '0.6rem',
                background: '#141a2a',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '14px',
                padding: '1.2rem 0.5rem',
                cursor: 'pointer', textDecoration: 'none',
                color: 'var(--neon-green, #00ff88)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(0,255,136,0.07)';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(0,255,136,0.3)';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
                (e.currentTarget as HTMLAnchorElement).style.background = '#141a2a';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.06)';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
              }}
            >
              <div style={{
                width: '56px', height: '56px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--neon-green, #00ff88)',
              }}>
                {icon}
              </div>
              <span style={{
                fontSize: '0.75rem', fontWeight: 700,
                color: '#2D3436', textAlign: 'center', lineHeight: 1.3,
              }}>{label}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── WHY FIXEDAIM ── */}
      <section style={{ marginBottom: '2.5rem', background: 'var(--bg-card, #1e2235)', border: '1px solid var(--border, #2a3047)', borderRadius: '16px', padding: '1.75rem 1.5rem' }}>
        <h2 style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--neon-cyan, #00f5ff)', margin: '0 0 1rem' }}>
          {tr("Why Use FixedAim's CPS Test?\n        ")}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          {[
            { icon: '📈', title: 'Real-time Graph', desc: 'Live CPS graph with hover tooltip — see exactly when your speed peaks or drops.' },
            { icon: '🛡️', title: 'Anti-Cheat Built-in', desc: 'Detects macros and auto-clickers using interval analysis — your score is genuine.' },
            { icon: '🖱️', title: 'Left + Right Click', desc: 'Test both mouse buttons independently. Most tools only support left click.' },
            { icon: '📊', title: 'Session History', desc: 'Every test run saved in a session table — track your improvement across attempts.' },
            { icon: '⚡', title: 'Sub-ms Accuracy', desc: 'Uses performance.now() for sub-millisecond timing — not a simple click counter.' },
            { icon: '📱', title: 'Works Everywhere', desc: 'PC, Mac, mobile, tablet — no download, no account, no ads.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '10px', padding: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>{icon}</div>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem', marginBottom: '0.3rem' }}>{title}</div>
              <div style={{ color: '#6b7280', fontSize: '0.8rem', lineHeight: 1.5 }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ SECTION ── */}
      <FaqSection />

      {/* ── PRO SEO ARTICLE ── */}
      <SeoArticle />

      {/* ── CONTEXTUAL KNOWLEDGE SIDEBAR (NO CHAT, CLEAN READER PANEL) ── */}
      <ContextSidebar />
    </div>
  );
}