"use client";

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/MouseSensitivityPage.json';
import { useLang } from '../contexts/LanguageContext';

const GAMES = [
  { id: 'cs2', n: 'Counter-Strike 2 / CS:GO', y: 0.022 },
  { id: 'val', n: 'Valorant', y: 0.07 },
  { id: 'apex', n: 'Apex Legends', y: 0.022 },
  { id: 'ow2', n: 'Overwatch 2', y: 0.0066 },
  { id: 'fn', n: 'Fortnite (X-axis %)', y: 0.005555 },
  { id: 'cod', n: 'Call of Duty / Warzone', y: 0.0066 },
  { id: 'r6', n: 'Rainbow Six Siege (1x)', y: 0.00572958 },
  { id: 'qc', n: 'Quake Champions', y: 0.022 },
  { id: 'tf2', n: 'Team Fortress 2 / Source', y: 0.022 },
  { id: 'rust', n: 'Rust', y: 0.03 },
  { id: 'd2', n: 'Destiny 2', y: 0.0066 },
  { id: 'pubg', n: 'PUBG', y: 0.002197 },
];

const BY_ID: Record<string, (typeof GAMES)[number]> = Object.fromEntries(
  GAMES.map((g) => [g.id, g])
);

const STORE_KEY = 'fixedaim-sens-v1';

function fmt(n: number): string {
  if (!Number.isFinite(n)) return '–';
  const a = Math.abs(n);
  const d = a >= 100 ? 1 : a >= 10 ? 2 : a >= 1 ? 3 : 5;
  return String(parseFloat(n.toFixed(d)));
}

function cm360(s: number, y: number, d: number) {
  return (360 * 2.54) / (s * y * d);
}

function sensFor(cm: number, y: number, d: number) {
  return (360 * 2.54) / (cm * y * d);
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I convert my mouse sensitivity from one game to another?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Select your original game and your target game in the calculator above, enter your current in-game sensitivity, and the tool will automatically output the matching sensitivity value for your new game based on identical cm/360 physical movement.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does changing my DPI affect my sensitivity conversion?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'If you use the same DPI for both games, your converted sensitivity remains accurate regardless of what DPI number you enter. However, if you are switching to a new DPI at the same time (for example, going from 400 DPI to 800 DPI), entering both your “From DPI” and “To DPI” will automatically adjust the in-game sensitivity so your true aim speed (cm/360) stays the same.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why does my converted sensitivity still feel slightly different?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Even with an identical cm/360, a game can feel slightly faster or slower due to Field of View (FOV) differences, monitor aspect ratio, or ADS (Aim Down Sights) multipliers. For the closest match, try to match your horizontal/vertical FOV across games and adjust your ADS or scope sensitivity multipliers separately.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I use the same sensitivity for every game?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For most competitive shooters, keeping the same cm/360 is ideal for building reliable muscle memory. However, fast-paced tracking games with vertical movement (like Apex Legends or Overwatch 2) often benefit from a slightly faster sensitivity than precision tactical shooters (like Valorant or CS2).',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a good sensitivity for FPS games?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'There is no single “best” sensitivity, as it depends on your mousepad size and whether you aim with your wrist or arm. As a general baseline, most competitive FPS players fall between 25 cm/360 and 55 cm/360 (roughly equivalent to an eDPI of 200–400 in Valorant or 600–1200 in CS2).',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Windows mouse sensitivity affect in-game sensitivity?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Modern competitive games use Raw Input by default, which bypasses Windows pointer speed settings and reads data directly from your mouse sensor. To ensure maximum consistency, keep your Windows pointer speed at the default 6/11 notch and disable “Enhance pointer precision” (mouse acceleration).',
      },
    },
  ],
};

export default function MouseSensitivityPage() {
  const { tr } = usePageI18n(pageDict);
  const { localeHref } = useLang();

  const [fromGame, setFromGame] = useState('cs2');
  const [toGame, setToGame] = useState('val');
  const [fromSens, setFromSens] = useState('0.8');
  const [fromDpi, setFromDpi] = useState('800');
  const [toDpi, setToDpi] = useState('800');
  const [lockDpi, setLockDpi] = useState(true);
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  const [dGame, setDGame] = useState('val');
  const [dVal, setDVal] = useState('30');
  const [dDpi, setDDpi] = useState('800');
  const [aVal, setAVal] = useState('90');
  const [mpad, setMpad] = useState('45');
  const [toast, setToast] = useState('');

  // Restore from URL params or localStorage
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (q.get('from') && BY_ID[q.get('from')!]) {
        setFromGame(q.get('from')!);
        if (q.get('to') && BY_ID[q.get('to')!]) setToGame(q.get('to')!);
        if (q.get('sens')) setFromSens(q.get('sens')!);
        if (q.get('dpi')) setFromDpi(q.get('dpi')!);
        if (q.get('tdpi')) {
          setToDpi(q.get('tdpi')!);
          setLockDpi(q.get('tdpi') === q.get('dpi'));
        }
      } else if (saved) {
        if (BY_ID[saved.fg]) setFromGame(saved.fg);
        if (BY_ID[saved.tg]) setToGame(saved.tg);
        if (saved.fs) setFromSens(String(saved.fs));
        if (saved.fd) setFromDpi(String(saved.fd));
        if (saved.td) setToDpi(String(saved.td));
        setLockDpi(Boolean(saved.lock));
        if (saved.u === 'in') setUnit('in');
      }
    } catch {
      // ignore
    }
  }, []);

  const effectiveToDpi = lockDpi ? fromDpi : toDpi;

  useEffect(() => {
    try {
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({
          fg: fromGame,
          tg: toGame,
          fs: parseFloat(fromSens),
          fd: parseFloat(fromDpi),
          td: parseFloat(effectiveToDpi),
          lock: lockDpi,
          u: unit,
        })
      );
    } catch {
      // ignore
    }
  }, [fromGame, toGame, fromSens, fromDpi, effectiveToDpi, lockDpi, unit]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 1400);
  };

  const copyText = (text: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(tr('Copied')),
        () => showToast(tr('Copy failed'))
      );
    }
  };

  const dist = (cm: number) => (unit === 'cm' ? cm : cm / 2.54);
  const toCm = (v: number) => (unit === 'cm' ? v : v * 2.54);
  const ulabel = unit === 'cm' ? 'cm' : 'in';

  const result = useMemo(() => {
    const fg = BY_ID[fromGame];
    const tg = BY_ID[toGame];
    const fs = parseFloat(fromSens);
    const fd = parseFloat(fromDpi);
    const td = parseFloat(effectiveToDpi);
    const ok = fs > 0 && fd > 0 && td > 0;
    if (!ok) return { ok: false, cm: NaN, ns: NaN, fd, td, fs, fg, tg };
    const cm = cm360(fs, fg.y, fd);
    const ns = sensFor(cm, tg.y, td);
    return { ok: true, cm, ns, fd, td, fs, fg, tg };
  }, [fromGame, toGame, fromSens, fromDpi, effectiveToDpi]);

  const distCalc = useMemo(() => {
    const g = BY_ID[dGame];
    const v = parseFloat(dVal);
    const d = parseFloat(dDpi);
    if (v > 0 && d > 0) {
      const s = sensFor(toCm(v), g.y, d);
      return { s, edpi: s * d, gameShort: g.n.split(' (')[0] };
    }
    return null;
  }, [dGame, dVal, dDpi, unit]);

  const angleCalc = useMemo(() => {
    const a = parseFloat(aVal);
    const w = parseFloat(mpad);
    if (a >= 0 && result.cm > 0) {
      const t = (result.cm * a) / 360;
      const pct = w > 0 ? (result.cm / toCm(w)) * 100 : null;
      return { t, a, pct };
    }
    return null;
  }, [aVal, mpad, result.cm, unit]);

  return (
    <div className="fa-ms-root">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <style>{`
        .fa-ms-root {
          --ms-bg: #0f141b;
          --ms-panel: #161d27;
          --ms-line: #26303d;
          --ms-text: #e7ecf3;
          --ms-mute: #92a0b3;
          --ms-accent: #6cb6ff;
          --ms-hot: #f4b942;
          --ms-bad: #ff7b7b;
          background: var(--ms-bg);
          color: var(--ms-text);
          font-family: Barlow, system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
          line-height: 1.55;
          border-radius: 12px;
          margin: 12px auto;
          max-width: 1060px;
        }
        .fa-ms-wrap { max-width: 1040px; margin: 0 auto; padding: 28px 18px 64px; }
        .fa-ms-crumb { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--ms-mute); margin-bottom: 14px; flex-wrap: wrap; }
        .fa-ms-crumb a { color: var(--ms-accent); text-decoration: none; font-weight: 600; }
        .fa-ms-crumb a:hover { text-decoration: underline; }
        .fa-ms-root h1 { font: 700 clamp(2rem,5.5vw,3.3rem)/1.05 "Barlow Condensed", "Arial Narrow", Arial, sans-serif; margin: 0 0 10px; letter-spacing: 0.2px; }
        .fa-ms-root h2 { font: 700 1.55rem/1.15 "Barlow Condensed", "Arial Narrow", Arial, sans-serif; margin: 0 0 4px; }
        .fa-ms-lead { color: var(--ms-mute); max-width: 62ch; margin: 0 0 24px; }
        .fa-ms-panel { background: var(--ms-panel); border: 1px solid var(--ms-line); border-radius: 10px; padding: 22px; margin-bottom: 22px; }
        .fa-ms-sub { color: var(--ms-mute); margin: 0 0 16px; font-size: 0.95rem; }
        .fa-ms-grid { display: grid; gap: 18px; }
        .fa-ms-two { grid-template-columns: 1fr 1fr; }
        .fa-ms-conv { grid-template-columns: 1fr auto 1fr; align-items: start; }
        @media (max-width: 760px) {
          .fa-ms-two, .fa-ms-conv { grid-template-columns: 1fr; }
          .fa-ms-swap { justify-self: center; }
        }
        .fa-ms-col h3 { font: 600 1.1rem "Barlow Condensed", sans-serif; margin: 0 0 10px; color: var(--ms-accent); }
        .fa-ms-root label { display: block; font-size: 0.85rem; color: var(--ms-mute); margin: 10px 0 4px; }
        .fa-ms-root input, .fa-ms-root select { width: 100%; background: var(--ms-bg); border: 1px solid var(--ms-line); border-radius: 6px; padding: 10px 12px; min-height: 44px; color: var(--ms-text); }
        .fa-ms-root button { cursor: pointer; background: #1e2835; border: 1px solid var(--ms-line); border-radius: 6px; padding: 8px 14px; min-height: 44px; color: var(--ms-text); }
        .fa-ms-root button:hover { border-color: var(--ms-accent); }
        .fa-ms-swap { align-self: center; margin-top: 28px; font-size: 1.3rem; width: 48px; padding: 0; }
        .fa-ms-dpis { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
        .fa-ms-dpis button { min-height: 34px; padding: 2px 10px; font-size: 0.85rem; color: var(--ms-mute); }
        .fa-ms-result { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 18px; margin-top: 22px; padding-top: 20px; border-top: 1px solid var(--ms-line); }
        @media (max-width: 760px) { .fa-ms-result { grid-template-columns: 1fr 1fr; } .fa-ms-result .fa-ms-big { grid-column: 1 / -1; } }
        .fa-ms-big .fa-ms-num { font: 700 clamp(2.8rem,9vw,4.8rem)/1 "Barlow Condensed", sans-serif; color: var(--ms-hot); }
        .fa-ms-num-s { font: 700 1.9rem/1.1 "Barlow Condensed", sans-serif; }
        .fa-ms-cap { color: var(--ms-mute); font-size: 0.85rem; }
        .fa-ms-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-top: 12px; }
        .fa-ms-seg { display: inline-flex; border: 1px solid var(--ms-line); border-radius: 6px; overflow: hidden; }
        .fa-ms-seg button { border: 0; border-radius: 0; min-height: 36px; padding: 4px 14px; background: transparent; color: var(--ms-mute); }
        .fa-ms-seg button[aria-pressed="true"] { background: var(--ms-accent); color: #08121c; font-weight: 600; }
        .fa-ms-root table { width: 100%; border-collapse: collapse; }
        .fa-ms-root th, .fa-ms-root td { text-align: left; padding: 9px 8px; border-bottom: 1px solid var(--ms-line); }
        .fa-ms-root th { font-weight: 600; color: var(--ms-mute); font-size: 0.85rem; }
        .fa-ms-root td.v { font: 600 1.15rem "Barlow Condensed", sans-serif; color: var(--ms-hot); font-variant-numeric: tabular-nums; }
        .fa-ms-root tr.src td:first-child { color: var(--ms-accent); }
        .fa-ms-root td button { min-height: 32px; padding: 2px 10px; font-size: 0.85rem; }
        .fa-ms-err { color: var(--ms-bad); min-height: 1.4em; font-size: 0.9rem; margin-top: 8px; }
        .fa-ms-out { font: 600 2rem/1.1 "Barlow Condensed", sans-serif; color: var(--ms-hot); margin-top: 14px; }
        .fa-ms-note { color: var(--ms-mute); font-size: 0.88rem; }
        .fa-ms-article h2 { margin: 26px 0 8px; }
        .fa-ms-article h2:first-child { margin-top: 0; }
        .fa-ms-article h3 { font: 600 1.2rem/1.25 "Barlow Condensed", sans-serif; margin: 20px 0 4px; }
        .fa-ms-article p, .fa-ms-article li { max-width: 72ch; color: #c9d3e0; }
        .fa-ms-article ol, .fa-ms-article ul { padding-left: 1.3em; margin: 8px 0; }
        .fa-ms-article li { margin: 6px 0; }
        .fa-ms-article strong { color: var(--ms-text); }
        .fa-ms-toast { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); background: var(--ms-accent); color: #08121c; padding: 8px 16px; border-radius: 6px; font-weight: 600; z-index: 9999; }
      `}</style>

      <main className="fa-ms-wrap">
        <nav className="fa-ms-crumb" aria-label="Breadcrumb">
          <Link href={localeHref('/')}>{tr('Home')}</Link>
          <span>/</span>
          <Link href={localeHref('/mouse')}>{tr('Mouse')}</Link>
          <span>/</span>
          <span>{tr('Mouse Sensitivity Converter')}</span>
        </nav>

        <h1>{tr('Mouse Sensitivity Converter: Keep Your Aim Consistent Across Every Game')}</h1>
        <p className="fa-ms-lead">
          {tr('Switching between different first-person shooters (FPS) shouldn’t ruin your muscle memory. Our free Mouse Sensitivity Converter lets you seamlessly transfer your exact aim settings from one game to another, so every flick, turn, and micro-adjustment feels identical, no matter what you play.')}
        </p>

        <section className="fa-ms-panel">
          <div className="fa-ms-grid fa-ms-conv">
            <div className="fa-ms-col">
              <h2 style={{ fontSize: '1.1rem', margin: '0 0 10px', color: 'var(--ms-accent)' }}>{tr('Convert from')}</h2>
              <label htmlFor="fromGame">{tr('Game')}</label>
              <select id="fromGame" value={fromGame} onChange={(e) => setFromGame(e.target.value)}>
                {GAMES.map((g) => (
                  <option key={g.id} value={g.id}>{g.n}</option>
                ))}
              </select>
              <label htmlFor="fromSens">{tr('In-game sensitivity')}</label>
              <input id="fromSens" type="number" step="any" min="0" inputMode="decimal" value={fromSens} onChange={(e) => setFromSens(e.target.value)} />
              <label htmlFor="fromDpi">{tr('Mouse DPI')}</label>
              <input id="fromDpi" type="number" step="any" min="1" inputMode="numeric" value={fromDpi} onChange={(e) => setFromDpi(e.target.value)} />
            </div>

            <button
              className="fa-ms-swap"
              type="button"
              aria-label="Swap games"
              title="Swap games"
              onClick={() => {
                setFromGame(toGame);
                setToGame(fromGame);
                if (result.ok && result.ns > 0) setFromSens(fmt(result.ns));
              }}
            >
              ⇄
            </button>

            <div className="fa-ms-col">
              <h2 style={{ fontSize: '1.1rem', margin: '0 0 10px', color: 'var(--ms-accent)' }}>{tr('Convert to')}</h2>
              <label htmlFor="toGame">{tr('Game')}</label>
              <select id="toGame" value={toGame} onChange={(e) => setToGame(e.target.value)}>
                {GAMES.map((g) => (
                  <option key={g.id} value={g.id}>{g.n}</option>
                ))}
              </select>
              <label htmlFor="toDpi">{tr('Mouse DPI')}</label>
              <input
                id="toDpi"
                type="number"
                step="any"
                min="1"
                inputMode="numeric"
                value={effectiveToDpi}
                onChange={(e) => {
                  setLockDpi(false);
                  setToDpi(e.target.value);
                }}
              />
              <div className="fa-ms-dpis" aria-label="Quick DPI values">
                {[400, 800, 1600, 3200].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => {
                      setLockDpi(false);
                      setToDpi(String(v));
                    }}
                  >
                    {v} DPI
                  </button>
                ))}
              </div>
              <label className="fa-ms-row" style={{ marginTop: 14 }}>
                <input
                  type="checkbox"
                  style={{ width: 'auto', minHeight: 0 }}
                  checked={lockDpi}
                  onChange={(e) => setLockDpi(e.target.checked)}
                />
                {tr('Use the same DPI on both sides')}
              </label>
            </div>
          </div>

          <div className="fa-ms-err" role="alert">
            {result.ok ? '' : tr('Enter a sensitivity and DPI greater than zero.')}
          </div>

          <div className="fa-ms-result" aria-live="polite">
            <div className="fa-ms-big">
              <div className="fa-ms-cap">{tr('Your sensitivity in the new game')}</div>
              <div className="fa-ms-num">{result.ok ? fmt(result.ns) : '–'}</div>
              <div className="fa-ms-row">
                <button type="button" onClick={() => result.ok && copyText(fmt(result.ns))}>{tr('Copy value')}</button>
                <button
                  type="button"
                  onClick={() => {
                    const url = `${window.location.origin}${window.location.pathname}?from=${fromGame}&to=${toGame}&sens=${fromSens}&dpi=${fromDpi}&tdpi=${effectiveToDpi}`;
                    copyText(url);
                  }}
                >
                  {tr('Copy share link')}
                </button>
              </div>
            </div>
            <div>
              <div className="fa-ms-cap">{tr('Distance per 360°')}</div>
              <div className="fa-ms-num-s">{result.ok ? `${fmt(dist(result.cm))} ${ulabel}` : '–'}</div>
              <div className="fa-ms-cap">
                {result.ok ? `${fmt(unit === 'cm' ? result.cm / 2.54 : result.cm)} ${unit === 'cm' ? 'in' : 'cm'}` : ''}
              </div>
            </div>
            <div>
              <div className="fa-ms-cap">{tr('eDPI (sens × DPI)')}</div>
              <div className="fa-ms-num-s">{result.ok ? fmt(result.ns * result.td) : '–'}</div>
              <div className="fa-ms-cap">
                {result.ok ? `${tr('From:')} ${fmt(result.fs * result.fd)} ${tr('in')} ${result.fg.n.split(' (')[0].split(' /')[0]}` : ''}
              </div>
            </div>
          </div>

          <div className="fa-ms-row">
            <span className="fa-ms-cap">{tr('Distance unit')}</span>
            <span className="fa-ms-seg" role="group" aria-label="Distance unit">
              <button type="button" aria-pressed={unit === 'cm'} onClick={() => setUnit('cm')}>cm</button>
              <button type="button" aria-pressed={unit === 'in'} onClick={() => setUnit('in')}>inches</button>
            </span>
          </div>
        </section>

        <section className="fa-ms-panel">
          <h2>{tr('Every game at once')}</h2>
          <p className="fa-ms-sub">{tr('Your current feel, converted for every supported game at the target DPI.')}</p>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>{tr('Game')}</th>
                  <th>{tr('Sensitivity')}</th>
                  <th>{tr('Distance / 360°')}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {result.ok &&
                  GAMES.map((g) => {
                    const v = fmt(sensFor(result.cm, g.y, result.td));
                    return (
                      <tr key={g.id} className={g.id === fromGame ? 'src' : undefined}>
                        <td>{g.n}</td>
                        <td className="v">{v}</td>
                        <td>{fmt(dist(result.cm))} {ulabel}</td>
                        <td><button type="button" onClick={() => copyText(v)}>{tr('Copy')}</button></td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </section>

        <div className="fa-ms-grid fa-ms-two">
          <section className="fa-ms-panel">
            <h2>{tr('Start from a distance')}</h2>
            <p className="fa-ms-sub">{tr('Know how far you want to move for a full turn? Get the sensitivity.')}</p>
            <label htmlFor="dGame">{tr('Game')}</label>
            <select id="dGame" value={dGame} onChange={(e) => setDGame(e.target.value)}>
              {GAMES.map((g) => (
                <option key={g.id} value={g.id}>{g.n}</option>
              ))}
            </select>
            <label htmlFor="dVal">{tr('Distance per 360°')} ({ulabel})</label>
            <input id="dVal" type="number" step="any" min="0" inputMode="decimal" value={dVal} onChange={(e) => setDVal(e.target.value)} />
            <label htmlFor="dDpi">{tr('Mouse DPI')}</label>
            <input id="dDpi" type="number" step="any" min="1" inputMode="numeric" value={dDpi} onChange={(e) => setDDpi(e.target.value)} />
            <div className="fa-ms-out">{distCalc ? fmt(distCalc.s) : '–'}</div>
            <div className="fa-ms-note">
              {distCalc ? `eDPI ${fmt(distCalc.edpi)} ${tr('in')} ${distCalc.gameShort}` : ''}
            </div>
          </section>

          <section className="fa-ms-panel">
            <h2>{tr('Mouse travel for any angle')}</h2>
            <p className="fa-ms-sub">{tr('Based on the sensitivity entered above. Handy for judging flicks and micro-adjustments.')}</p>
            <label htmlFor="aVal">{tr('Turn angle (degrees)')}</label>
            <input id="aVal" type="number" step="any" min="0" inputMode="decimal" value={aVal} onChange={(e) => setAVal(e.target.value)} />
            <div className="fa-ms-out">{angleCalc ? `${fmt(dist(angleCalc.t))} ${ulabel}` : '–'}</div>
            <div className="fa-ms-note">
              {angleCalc ? `${tr('About')} ${fmt(angleCalc.t * 10)} mm ${tr('of mouse movement for')} ${fmt(angleCalc.a)}°.` : ''}
            </div>
            <label htmlFor="mpad">{tr('Mousepad width')} ({ulabel})</label>
            <input id="mpad" type="number" step="any" min="0" inputMode="decimal" value={mpad} onChange={(e) => setMpad(e.target.value)} />
            <div className="fa-ms-note" style={{ marginTop: 8 }}>
              {angleCalc && angleCalc.pct != null
                ? `${tr('A full 360° uses about')} ${fmt(angleCalc.pct)}% ${tr('of that mousepad width.')}`
                : ''}
            </div>
          </section>
        </div>

        <article className="fa-ms-panel fa-ms-article">
          <h2>{tr('How to use the mouse sensitivity calculator')}</h2>
          <ol>
            <li><strong>{tr('Select your “Convert From” game:')}</strong> {tr('choose the game where you already have your ideal sensitivity dialed in (e.g., Valorant, CS2, Apex Legends).')}</li>
            <li><strong>{tr('Select your “Convert To” game:')}</strong> {tr('choose the new game you want to transfer your aim to.')}</li>
            <li><strong>{tr('Enter your current sensitivity:')}</strong> {tr('type in your exact in-game sensitivity number.')}</li>
            <li><strong>{tr('Input your mouse DPI (optional):')}</strong> {tr('enter your current mouse DPI (e.g., 400, 800, 1600) to calculate your exact eDPI and cm/360 distance. If you’re keeping the same DPI across games, you can leave the default value.')}</li>
            <li><strong>{tr('Copy your new sensitivity:')}</strong> {tr('paste the converted sensitivity directly into your target game’s settings menu.')}</li>
          </ol>

          <h2>{tr('Why use a sensitivity converter?')}</h2>
          <p>{tr('Every game engine calculates mouse movement differently. A sensitivity of 2.0 in Counter-Strike 2 is vastly different from 2.0 in Overwatch 2 or Call of Duty.')}</p>
          <ul>
            <li><strong>{tr('Preserve muscle memory:')}</strong> {tr('your brain and hand learn physical distances on your mousepad, not arbitrary in-game numbers. Converting your sensitivity ensures a 180-degree turn requires the exact same physical swipe in every game.')}</li>
            <li><strong>{tr('Instant and accurate calculations:')}</strong> {tr('eliminates guesswork and tedious trial-and-error in the firing range.')}</li>
            <li><strong>{tr('Supports all major titles:')}</strong> {tr('works across tactical shooters, battle royales, and arena FPS games, including Valorant, CS2, Apex Legends, Fortnite, Call of Duty: Warzone, Overwatch 2, Rainbow Six Siege, Destiny 2, and PUBG.')}</li>
          </ul>

          <h2>{tr('Key aiming terms explained')}</h2>
          <h3>{tr('What is DPI (Dots Per Inch)?')}</h3>
          <p>{tr('DPI is a hardware setting that measures how sensitive your mouse sensor is. A higher DPI means your cursor moves farther on screen with less physical hand movement. Most competitive FPS players use 400, 800, or 1600 DPI.')}</p>
          <h3>{tr('What is eDPI (Effective DPI)?')}</h3>
          <p>{tr('eDPI combines your hardware DPI and your in-game sensitivity into one universal number (eDPI = Mouse DPI × In-Game Sensitivity). It allows you to compare your true sensitivity with pro players, even if you use different mouse DPIs, within the same game.')}</p>
          <h3>{tr('What is cm/360 (or in/360)?')}</h3>
          <p>{tr('cm/360 is the gold standard for cross-game aim consistency. It measures the exact physical distance (in centimeters or inches) you must move your mouse across your mousepad to perform a full 360-degree turn in-game. Matching your cm/360 guarantees identical hip-fire sensitivity across any game engine.')}</p>

          <h2>{tr('Frequently asked questions')}</h2>
          <h3>{tr('How do I convert my mouse sensitivity from one game to another?')}</h3>
          <p>{tr('Select your original game and your target game in the calculator above, enter your current in-game sensitivity, and the tool will automatically output the matching sensitivity value for your new game based on identical cm/360 physical movement.')}</p>
          <h3>{tr('Does changing my DPI affect my sensitivity conversion?')}</h3>
          <p>{tr('If you use the same DPI for both games, your converted sensitivity remains accurate regardless of what DPI number you enter. However, if you are switching to a new DPI at the same time (for example, going from 400 DPI to 800 DPI), entering both your “From DPI” and “To DPI” will automatically adjust the in-game sensitivity so your true aim speed (cm/360) stays the same.')}</p>
          <h3>{tr('Why does my converted sensitivity still feel slightly different?')}</h3>
          <p>{tr('Even with an identical cm/360, a game can feel slightly faster or slower due to Field of View (FOV) differences, monitor aspect ratio, or ADS (Aim Down Sights) multipliers. For the closest match, try to match your horizontal/vertical FOV across games and adjust your ADS or scope sensitivity multipliers separately.')}</p>
          <h3>{tr('Should I use the same sensitivity for every game?')}</h3>
          <p>{tr('For most competitive shooters, keeping the same cm/360 is ideal for building reliable muscle memory. However, fast-paced tracking games with vertical movement (like Apex Legends or Overwatch 2) often benefit from a slightly faster sensitivity than precision tactical shooters (like Valorant or CS2).')}</p>
          <h3>{tr('What is a good sensitivity for FPS games?')}</h3>
          <p>{tr('There is no single “best” sensitivity, as it depends on your mousepad size and whether you aim with your wrist or arm. As a general baseline, most competitive FPS players fall between 25 cm/360 and 55 cm/360 (roughly equivalent to an eDPI of 200–400 in Valorant or 600–1200 in CS2).')}</p>
          <h3>{tr('Does Windows mouse sensitivity affect in-game sensitivity?')}</h3>
          <p>{tr('Modern competitive games use Raw Input by default, which bypasses Windows pointer speed settings and reads data directly from your mouse sensor. To ensure maximum consistency, keep your Windows pointer speed at the default 6/11 notch and disable “Enhance pointer precision” (mouse acceleration).')}</p>
        </article>

        <section className="fa-ms-panel">
          <h2>{tr('How it works')}</h2>
          <p className="fa-ms-note">
            {tr('Each game turns one mouse count into a fixed angle, called yaw. Distance per 360° is 360 ÷ (sensitivity × yaw × DPI) inches. Two setups with the same distance per 360° feel the same on your mousepad, whatever the game or DPI. Yaw values are community-measured; a few games round displayed sensitivity, so check results in the game’s training range. Low DPI (400–800) with a higher in-game sensitivity is generally recommended to avoid pixel skipping.')}
          </p>
        </section>
      </main>

      {toast && <div className="fa-ms-toast" role="status">{toast}</div>}
    </div>
  );
}
