"use client";

import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/MousePage.json';
import Link from 'next/link';
import { useLang } from '../contexts/LanguageContext';
const tools = [
  { to: '/mouse-packet-loss', title: 'Mouse Packet Loss Test', desc: 'Check wireless mouse stutter, polling rate, jitter, and input gaps directly in your browser.', color: '#4ade80', tag: 'New' },
  { to: '/double-click', title: 'Double Click Test', desc: 'Measure the interval between double-clicks. Test your mouse double-click speed.', color: '#00f5ff', tag: '' },
  { to: '/scroll-test', title: 'Scroll Wheel Test', desc: 'Test your scroll wheel speed and sensitivity. Count scrolls per second in both directions.', color: '#fb923c', tag: '' },
  { to: '/mouse-accuracy', title: 'Mouse Accuracy', desc: 'Click targets of varying sizes to test your mouse precision. Smaller targets earn more points.', color: '#a855f7', tag: '' },
  { to: '/mouse-sensitivity', title: 'Mouse Sensitivity Converter', desc: 'Convert your exact mouse sensitivity between FPS games using cm/360 and eDPI.', color: '#6cb6ff', tag: 'New' },
];

export default function MousePage() {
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
    background: #FFFFFF;
    border: 3px solid #000000;
    box-shadow: 6px 6px 0 0 #000000;
    border-radius: 0;
    padding: 2rem;
  }
  .cod-tip-title {
    font-family: 'Public Sans', 'Barlow Condensed', sans-serif;
    font-size: 1.35rem;
    font-weight: 900;
    letter-spacing: -0.01em;
    text-transform: uppercase;
    color: #000000;
    margin-bottom: 0.75rem;
  }
  .cod-tip-desc {
    color: #111111;
  }
  .cod-tip-item {
    background: #FFFDF5;
    border: 2px solid #000000;
    box-shadow: 3px 3px 0 0 #000000;
    border-radius: 0;
    padding: 1.1rem;
  }
  .cod-tip-item-title {
    font-family: 'Public Sans', 'Barlow Condensed', sans-serif;
    font-weight: 900;
    font-size: 1.05rem;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: #000000;
    margin-bottom: 0.4rem;
  }
  .cod-tip-item-desc {
    color: #2D3436;
  }
`}</style>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div className="section-label">{tr("Category")}</div>
        <h1 translate="no" className="tool-title">{t.hubs.mouse.h1}</h1>
        <p translate="no" className="tool-subtitle">{t.hubs.mouse.sub}</p>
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
        <div className="cod-tip-title">{tr("Mouse Performance Tips")}</div>
        <p className="cod-tip-desc" style={{ fontSize: '0.92rem', lineHeight: '1.7', marginBottom: '1.5rem', fontWeight: 600 }}>
          {tr("Optimizing your mouse settings can drastically improve your aim. Professional gamers carefully tune their DPI, polling rate, and grip styles.\n        ")}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          {[
            { t: 'DPI Settings', d: 'Most pro gamers use 400–1600 DPI. Lower DPI = more precision.' },
            { t: 'Polling Rate', d: '1000Hz polling rate gives smoother cursor movement.' },
            { t: 'Mouse Grip', d: 'Claw grip allows faster clicking; palm grip is more ergonomic.' },
            { t: 'Surface Matters', d: 'A quality mousepad reduces jitter and improves accuracy.' },
          ].map(tip => (
            <div key={tr(tip.t)} className="cod-tip-item">
              <div className="cod-tip-item-title">{tr(tip.t)}</div>
              <div className="cod-tip-item-desc" style={{ fontSize: '0.85rem', lineHeight: '1.55', fontWeight: 500 }}>{tr(tip.d)}</div>
            </div>
          ))}
        </div>
      </div>

      <article style={{ marginTop: '2.5rem', background: 'var(--bg-card, #FFFFFF)', border: '3px solid #000000', boxShadow: '5px 5px 0 0 #000000', padding: '1.75rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 900, textTransform: 'uppercase', marginTop: 0, marginBottom: '0.85rem' }}>
          {tr("Complete Mouse Speed, Switch Health & Precision Testing\n        ")}</h2>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '0.9rem' }}>
          {tr("Competitive mouse performance depends on more than raw click speed. Use the ")}<Link href={localeHref('/mouse-packet-loss')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("CPS Test")}</Link> {tr("to measure your clicks per second across 1-second to 100-second intervals using regular, jitter, or butterfly clicking. If you suspect worn mechanical switches or accidental multi-registration, run the ")}<Link href={localeHref('/double-click')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Double Click Test")}</Link> {tr("to inspect microswitch chatter down to the millisecond.\n        ")}</p>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '0.9rem' }}>
          {tr("For FPS and MOBA players, pair your click speed drills with the ")}<Link href={localeHref('/mouse-accuracy')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Mouse Accuracy Test")}</Link> {tr("and ")}<Link href={localeHref('/scroll-test')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Scroll Wheel Test")}</Link> {tr("to evaluate cursor tracking, encoder steps, and overall sensor consistency directly in your browser.\n        ")}</p>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 800, marginTop: '1.25rem', marginBottom: '0.5rem' }}>
          {tr("Which Mouse Test Should You Run First?")}
        </h3>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '0.9rem' }}>
          {tr("If you want to benchmark raw clicking stamina for Minecraft PvP, clicker games, or rhythm titles, start with the 5-second or 10-second CPS Test. If your mouse registers phantom double-clicks during normal desktop browsing or drops drag selections, run the Double Click Test for 20 to 30 clicks to check whether switch debounce is failing. Competitive shooter players migrating from one title to another can use the ")}<Link href={localeHref('/mouse-sensitivity')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Mouse Sensitivity Converter")}</Link> {tr("to preserve identical cm/360 muscle memory across games.")}
        </p>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 800, marginTop: '1.25rem', marginBottom: '0.5rem' }}>
          {tr("Mouse Hardware Standards & Benchmark Targets")}
        </h3>
        <ul style={{ fontSize: '0.94rem', lineHeight: 1.7, paddingLeft: '1.25rem', marginBottom: 0 }}>
          <li><strong>{tr("Regular Clicking:")}</strong> {tr("6–8 CPS is the typical baseline; 8–10 CPS is strong for standard single-finger clicking.")}</li>
          <li><strong>{tr("Jitter & Butterfly Clicking:")}</strong> {tr("11–18+ CPS is achievable with dedicated technique and low-debounce optical or mechanical switches.")}</li>
          <li><strong>{tr("Switch Health:")}</strong> {tr("A healthy primary switch should record zero unintended sub-80ms intervals during normal single clicks.")}</li>
          <li><strong>{tr("Polling & DPI:")}</strong> {tr("Pair a 1000Hz+ polling rate with 400–1600 DPI and disable Windows Enhanced Pointer Precision for consistent tracking.")}</li>
        </ul>
      </article>
    </div>
  );
}