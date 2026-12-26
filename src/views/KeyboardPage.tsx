"use client";

import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/KeyboardPage.json';
import Link from 'next/link';
import { useLang } from '../contexts/LanguageContext';
const tools = [
  { to: '/keyboard-packet-loss', title: 'Keyboard Packet Loss Test', desc: 'Check missed keystrokes, double typing, stuck keys, chatter, and key rollover right in your browser.', color: '#00f5ff', tag: 'New' },
  { to: '/key-visualizer', title: 'Key Visualizer', desc: 'See every keystroke light up on a real-time keyboard display. Track your key usage patterns.', color: '#a855f7', tag: '' },
  { to: '/spacebar', title: 'Spacebar Counter', desc: 'Hit that spacebar as fast as you can. Great for clicking speed warm-ups.', color: '#4ade80', tag: '' },
  { to: '/accuracy', title: 'Accuracy Test', desc: 'Type provided text as accurately as possible. Focus on precision, not just speed.', color: '#fb923c', tag: '' },
  { to: '/keyboard-latency', title: 'Keyboard Latency Test', desc: 'Check input lag, key hold time, tap speed, chatter, and rollover right in your browser.', color: '#ffb547', tag: 'New' },
];

export default function KeyboardPage() {
  const { tr } = usePageI18n(pageDict);
  const { t, localeHref } = useLang();
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <style>{`
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&display=swap');
    .cod-hub-card {
    background: #FFFFFF;
    border: 3px solid #000000;
    box-shadow: 5px 5px 0 0 #000000;
    border-radius: 0;
    padding: 1.75rem 1.75rem 1.5rem 1.75rem;
    text-decoration: none;
    color: #000000;
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: space-between;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
    position: relative;
  }
  .cod-hub-card:hover {
    transform: translate(-2px, -2px);
    box-shadow: 7px 7px 0 0 #000000;
    border-color: #000000;
  }
  .cod-hub-title {
    font-family: 'Public Sans', 'Barlow Condensed', sans-serif;
    font-size: 1.4rem;
    font-weight: 900;
    letter-spacing: -0.01em;
    text-transform: uppercase;
    line-height: 1.1;
    margin-bottom: 0.5rem;
    color: #000000;
  }
  .cod-hub-tag {
    position: absolute;
    top: 1rem; right: 1rem;
    padding: 0.25rem 0.65rem;
    border-radius: 0;
    font-size: 0.72rem;
    font-weight: 900;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    background: #FFE033;
    border: 2px solid #000000;
    box-shadow: 2px 2px 0 0 #000000;
    color: #000000;
  }
  .cod-hub-desc {
    color: #2D3436;
    font-size: 0.9rem;
    line-height: 1.55;
    margin-bottom: 1.25rem;
    font-weight: 500;
  }
  .cod-hub-cta {
    font-family: 'Public Sans', 'Barlow Condensed', sans-serif;
    font-weight: 900;
    font-size: 0.95rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #000000;
  }
  .cod-tip-box {
    background: #0d0d0d;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 4px;
    padding: 1.75rem;
  }
  .cod-tip-title {
    font-family: 'Barlow Condensed', 'Arial Narrow', Arial, sans-serif;
    font-size: 1.15rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    margin-bottom: 1rem;
  }
  .cod-tip-item {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 4px;
    padding: 1rem;
  }
  .cod-tip-item-title {
    font-family: 'Barlow Condensed', 'Arial Narrow', Arial, sans-serif;
    font-weight: 700;
    font-size: 0.95rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    margin-bottom: 0.4rem;
  }
`}</style>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div className="section-label">{tr("Category")}</div>
        <h1 translate="no" className="tool-title">{t.hubs.keyboard.h1}</h1>
        <p translate="no" className="tool-subtitle">{t.hubs.keyboard.sub}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
        {tools.map(tool => (
          <Link key={tool.to} href={localeHref(tool.to)} className="cod-hub-card" style={{ ['--ch-accent' as string]: tool.color }}>
            <div>
              <div className="cod-hub-title" style={{ color: tool.color }}>{tr(tool.title)}</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: '1.6', marginBottom: '1.25rem' }}>{tr(tool.desc)}</p>
            </div>
            <span className="cod-hub-cta" style={{ color: tool.color }}>{tr("Start Test →")}</span>
          </Link>
        ))}
      </div>

      <div className="cod-tip-box">
        <div className="cod-tip-title" style={{ color: '#00f5ff' }}>{tr("Typing Improvement Tips")}</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          {[
            { t: 'Touch Typing', d: 'Learn to type without looking at the keyboard. Use all 10 fingers.' },
            { t: 'Practice Daily', d: '15–30 minutes of focused practice daily yields rapid improvement.' },
            { t: 'Focus on Accuracy', d: 'Accuracy first, then speed. Mistakes slow you down more than careful typing.' },
            { t: 'Proper Posture', d: 'Sit upright, elbows at 90°, wrists neutral. Reduces fatigue and errors.' },
          ].map(tip => (
            <div key={tr(tip.t)} className="cod-tip-item">
              <div className="cod-tip-item-title" style={{ color: '#00f5ff' }}>{tr(tip.t)}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: '1.5' }}>{tr(tip.d)}</div>
            </div>
          ))}
        </div>
      </div>

      <article style={{ marginTop: '2.5rem', background: 'var(--bg-card, #FFFFFF)', border: '3px solid #000000', boxShadow: '5px 5px 0 0 #000000', padding: '1.75rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 900, textTransform: 'uppercase', marginTop: 0, marginBottom: '0.85rem' }}>
          {tr("Why Benchmark Your Keyboard Performance Online?\n        ")}</h2>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '0.9rem' }}>
          {tr("Your keyboard is your primary input device for both competitive gaming and daily productivity. Whether you are trying to break past 100 WPM on a ")}<Link href={localeHref('/keyboard-packet-loss')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Typing Speed Test")}</Link>{tr(", verify N-key rollover (NKRO) and switch actuation with our ")}<Link href={localeHref('/key-visualizer')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Key Visualizer")}</Link>{tr(", or drill rapid thumb presses in the ")}<Link href={localeHref('/spacebar')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Spacebar Counter")}</Link>{tr(", measuring real-time input accuracy exposes hidden bottlenecks before they cost you in matches or work.\n        ")}</p>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '0.9rem' }}>
          {tr("Every FixedAim keyboard tool runs locally in your browser with sub-millisecond JavaScript event timing. No downloads or accounts are required—simply pick a test above to measure net WPM, raw character accuracy, key rollover, and sustained actuation consistency across mechanical, optical, or laptop keyboards.\n        ")}</p>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 800, marginTop: '1.25rem', marginBottom: '0.5rem' }}>
          {tr("How to Diagnose Keyboard Ghosting, Latency & Typing Bottlenecks")}
        </h3>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '0.9rem' }}>
          {tr("Start with the Key Visualizer and press common gaming chord combinations (such as W + A + Shift + Space + R) simultaneously to confirm full N-key rollover without ghosting. Next, run the ")}<Link href={localeHref('/keyboard-latency')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Keyboard Latency Test")}</Link> {tr("to measure key-press release timing and polling consistency, and use the ")}<Link href={localeHref('/accuracy')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Accuracy Test")}</Link> {tr("to isolate mistyped keys before pushing for higher WPM.")}
        </p>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 800, marginTop: '1.25rem', marginBottom: '0.5rem' }}>
          {tr("Typing Speed & Input Benchmarks")}
        </h3>
        <ul style={{ fontSize: '0.94rem', lineHeight: 1.7, paddingLeft: '1.25rem', marginBottom: 0 }}>
          <li><strong>{tr("Average Typing Speed:")}</strong> {tr("40–55 WPM with 92%+ accuracy is typical for everyday desktop use.")}</li>
          <li><strong>{tr("Fast & Competitive Typing:")}</strong> {tr("75–110+ WPM with 96%+ accuracy indicates strong touch-typing muscle memory.")}</li>
          <li><strong>{tr("Spacebar Speed:")}</strong> {tr("6–8 hits per second is average; 10–14+ hits per second is competitive for rhythm and movement games.")}</li>
          <li><strong>{tr("Switch & Polling:")}</strong> {tr("1000Hz keyboards and rapid-trigger Hall-effect switches minimize actuation delay during fast counter-strafing.")}</li>
        </ul>
      </article>
    </div>
  );
}