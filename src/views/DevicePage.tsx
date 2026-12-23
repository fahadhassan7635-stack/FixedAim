"use client";

import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/DevicePage.json';
import Link from 'next/link';
import { useLang } from '../contexts/LanguageContext';

const deviceTools = [
  {
    to: '/hz-test',
    title: 'Screen Refresh Rate (Hz) & Speed Test',
    desc: 'Measure your monitor refresh rate (Hz), frame time jitter, UFO motion smoothness, FPS, Core Web Vitals, and CPU performance.',
    color: '#2B4EDB',
  },
  {
    to: '/dead-pixel-test',
    title: 'Dead Pixel Test',
    desc: 'Inspect your monitor, laptop, or phone screen for dead, stuck, or hot pixels across 22 patterns with a built-in pixel fixer.',
    color: '#FF6B6B',
  },
  {
    to: '/speaker-test',
    title: 'Speaker & Audio Test',
    desc: 'Check stereo left & right channels, bass depth, frequency sweep, pink noise, and phase polarity in seconds.',
    color: '#FFE033',
  },
  {
    to: '/internet-speed',
    title: 'Internet Speed Test',
    desc: 'Measure your real-time download bandwidth, upload speed, ping latency, jitter variation, and packet loss in seconds.',
    color: '#00F5FF',
  },
  {
    to: '/double-click',
    title: 'Mouse Double Click Test',
    desc: 'Diagnose mouse microswitch chatter, register accidental double-clicks, and measure switch debounce timing in real time.',
    color: '#10B981',
  },
  {
    to: '/key-visualizer',
    title: 'Keyboard Visualizer & Matrix Test',
    desc: 'Test 104-key rollover (NKRO), ghosting, dead keys, and view live keystroke overlays without downloading software.',
    color: '#A29BFE',
  },
];

export default function DevicePage() {
  const { tr } = usePageI18n(pageDict);
  const { t, localeHref } = useLang();
  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '2rem 1.5rem', minHeight: '80vh' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&display=swap');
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
        html[data-theme="dark"] .cod-hub-card {
          background: #181A20 !important;
          border: 3px solid #000000 !important;
          box-shadow: 5px 5px 0 0 #FFE033 !important;
        }
        html[data-theme="dark"] .cod-hub-card:hover {
          box-shadow: 7px 7px 0 0 #FFE033 !important;
        }
        .cod-hub-title {
          font-family: 'Public Sans', 'Barlow Condensed', sans-serif;
          font-size: 1.35rem;
          font-weight: 900;
          letter-spacing: -0.01em;
          text-transform: uppercase;
          line-height: 1.2;
          margin-bottom: 0.65rem;
          color: #000000;
        }
        html[data-theme="dark"] .cod-hub-title {
          color: #FFFFFF !important;
        }
        .cod-hub-desc {
          color: #4A5568;
          font-size: 0.92rem;
          line-height: 1.55;
          margin-bottom: 1.25rem;
          font-weight: 500;
        }
        html[data-theme="dark"] .cod-hub-desc {
          color: #94A3B8 !important;
        }
        .cod-hub-cta {
          font-family: 'Public Sans', 'Barlow Condensed', sans-serif;
          font-weight: 900;
          font-size: 0.95rem;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        .cod-tip-box {
          background: #FFFFFF;
          border: 3px solid #000000;
          box-shadow: 6px 6px 0 0 #000000;
          border-radius: 0;
          padding: 2rem;
          margin-top: 3rem;
          color: #000000;
        }
        html[data-theme="dark"] .cod-tip-box {
          background: #181A20 !important;
          box-shadow: 6px 6px 0 0 #FFE033 !important;
          color: #FFFFFF !important;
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
        html[data-theme="dark"] .cod-tip-title {
          color: #FFFFFF !important;
        }
        .cod-tip-intro {
          color: #4A5568;
          font-size: 0.92rem;
          line-height: 1.7;
          margin-bottom: 1.5rem;
          font-weight: 600;
        }
        html[data-theme="dark"] .cod-tip-intro {
          color: #CBD5E1 !important;
        }
        .cod-tip-item {
          background: #FFFDF5;
          border: 2px solid #000000;
          box-shadow: 3px 3px 0 0 #000000;
          border-radius: 0;
          padding: 1.1rem;
        }
        html[data-theme="dark"] .cod-tip-item {
          background: #232730 !important;
          box-shadow: 3px 3px 0 0 #FFE033 !important;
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
        html[data-theme="dark"] .cod-tip-item-title {
          color: #FFFFFF !important;
        }
        .cod-tip-item-desc {
          color: #4A5568;
          font-size: 0.85rem;
          line-height: 1.55;
          font-weight: 500;
        }
        html[data-theme="dark"] .cod-tip-item-desc {
          color: #94A3B8 !important;
        }
      `}</style>

      {/* HEADER */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div className="section-label">{tr("Category")}</div>
        <h1 translate="no" className="tool-title" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)' }}>
          {t.hubs.device.h1}
        </h1>
        <p translate="no" className="tool-subtitle">
          {t.hubs.device.sub}
        </p>
      </div>

      {/* TOOLS GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
        {deviceTools.map((tool) => (
          <Link key={tool.to} href={localeHref(tool.to)} className="cod-hub-card">
            <div>
              <div className="cod-hub-title">{tr(tool.title)}</div>
              <p className="cod-hub-desc">{tr(tool.desc)}</p>
            </div>
            <span className="cod-hub-cta" style={{ color: tool.color }}>{tr("Launch Diagnostics →")}</span>
          </Link>
        ))}
      </div>

      {/* HARDWARE DIAGNOSTICS TIPS */}
      <div className="cod-tip-box">
        <div className="cod-tip-title">{tr("Hardware Calibration & Optimization Tips")}</div>
        <p className="cod-tip-intro">
          {tr("Accurate hardware testing requires zero interference. Follow these calibration tips before diagnosing your peripherals:\n        ")}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          {[
            { t: 'DisplayPort vs HDMI', d: 'Use DisplayPort 1.4 or HDMI 2.1 to enable 144Hz+ without color compression.' },
            { t: 'Clean Screen First', d: 'Wipe your screen with a dry microfiber cloth to avoid confusing dust with dead pixels.' },
            { t: 'Disable Sound Enhancements', d: 'Turn off Windows Sonic or Dolby Atmos when testing stereo channels & phase.' },
            { t: 'Close GPU Overlays', d: 'Third-party capture overlays can cap frame pacing or cause false stutter in UFO tests.' },
          ].map((tip) => (
            <div key={tr(tip.t)} className="cod-tip-item">
              <div className="cod-tip-item-title">{tr(tip.t)}</div>
              <div className="cod-tip-item-desc">{tr(tip.d)}</div>
            </div>
          ))}
        </div>
      </div>

      <article style={{ marginTop: '2.5rem', background: 'var(--bg-card, #FFFFFF)', border: '3px solid #000000', boxShadow: '5px 5px 0 0 #000000', padding: '1.75rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 900, textTransform: 'uppercase', marginTop: 0, marginBottom: '0.85rem' }}>
          {tr("Instant Browser Hardware Diagnostics — Zero Downloads\n        ")}</h2>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '0.9rem' }}>
          {tr("Before blaming your aim or blaming game servers, verify that your monitor, audio gear, and peripherals are operating at full specification. Our ")}<Link href={localeHref('/hz-test')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Screen Refresh Rate (Hz) & Speed Test")}</Link> {tr("measures true browser frame pacing and UFO motion smoothness to confirm your 144Hz, 240Hz, or 360Hz panel isn't stuck at 60Hz.\n        ")}</p>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '0.9rem' }}>
          {tr("Just bought a new laptop or monitor? Use the ")}<Link href={localeHref('/dead-pixel-test')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Dead Pixel Test")}</Link> {tr("to inspect solid color patterns for stuck subpixels, and run the ")}<Link href={localeHref('/speaker-test')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Speaker & Audio Test")}</Link> {tr("to check left/right stereo imaging, bass response, and phase polarity in seconds.\n        ")}</p>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 800, marginTop: '1.25rem', marginBottom: '0.5rem' }}>
          {tr("Pre-Match & New-Hardware Inspection Checklist")}
        </h3>
        <ul style={{ fontSize: '0.94rem', lineHeight: 1.7, paddingLeft: '1.25rem', marginBottom: 0 }}>
          <li><strong>{tr("Display Refresh Rate:")}</strong> {tr("Confirm Windows/macOS display settings and browser hardware acceleration are enabled so your monitor outputs its full Hz.")}</li>
          <li><strong>{tr("Panel Uniformity:")}</strong> {tr("Cycle through pure red, green, blue, black, and white screens in fullscreen to catch dead pixels or backlight bleed within your return window.")}</li>
          <li><strong>{tr("Audio Imaging:")}</strong> {tr("Test left and right channels independently to ensure headset cables or USB DACs aren't reversed or summed to mono.")}</li>
          <li><strong>{tr("Peripheral Switches:")}</strong> {tr("Follow up with the ")}<Link href={localeHref('/double-click')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Double Click Test")}</Link> {tr("and ")}<Link href={localeHref('/key-visualizer')} style={{ textDecoration: 'underline', fontWeight: 800 }}>{tr("Key Visualizer")}</Link> {tr("to rule out hardware chatter.")}</li>
        </ul>
      </article>
    </div>
  );
}
