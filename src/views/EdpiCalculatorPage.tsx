"use client";

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/EdpiCalculatorPage.json';
import { useLang } from '../contexts/LanguageContext';

interface GameDef {
  id: string;
  n: string;
  yaw: number | null;
}

const GAMES: GameDef[] = [
  { id: 'cs2', n: 'CS2', yaw: 0.022 },
  { id: 'val', n: 'Valorant', yaw: 0.07 },
  { id: 'apex', n: 'Apex Legends', yaw: 0.022 },
  { id: 'ow2', n: 'Overwatch 2', yaw: 0.0066 },
  { id: 'src', n: 'Quake / Source engine', yaw: 0.022 },
  { id: 'cus', n: 'Custom yaw', yaw: null },
];

interface SavedSetup {
  game: string;
  dpi: number;
  sens: number;
  edpi: number;
  cm: number;
}

function fmt(x: number, d = 2): string {
  return Number.isFinite(x) ? (+x.toFixed(d)).toString() : '–';
}

function cm360(yaw: number, sens: number, dpi: number): number {
  return yaw * sens * dpi > 0 ? (360 * 2.54) / (yaw * sens * dpi) : NaN;
}

function classifyKey(cm: number): string {
  if (!Number.isFinite(cm)) return '–';
  if (cm < 20) return 'Very high sensitivity';
  if (cm < 30) return 'High sensitivity';
  if (cm < 45) return 'Medium sensitivity';
  if (cm < 60) return 'Low sensitivity';
  return 'Very low sensitivity';
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is a higher or lower eDPI better?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Neither is strictly better. It depends on your playstyle and the game. Lower eDPI offers more precision in tactical shooters like Valorant and CS2, while higher eDPI makes it easier to track fast movement in games like Apex Legends or Overwatch 2.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Windows pointer speed affect eDPI?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'In most modern competitive shooters that use Raw Input, Windows pointer speed does not affect your eDPI. For games without raw input, keep Windows mouse speed at the default 6/11 and turn off Enhance pointer precision.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I use the same eDPI across different games?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Games use different sensitivity multipliers, so 800 eDPI in CS2 does not equal 800 eDPI in Valorant. Match your cm/360 instead.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between DPI and eDPI?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'DPI is a hardware setting that controls how far your cursor moves per inch of mouse movement. eDPI is DPI multiplied by in-game sensitivity and reflects your overall sensitivity in a specific game.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is 800 DPI or 1600 DPI better for the same eDPI?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'With the same eDPI, your turn distance is identical. 1600 DPI can give smoother micro-adjustments on high-refresh-rate monitors.',
      },
    },
  ],
};

export default function EdpiCalculatorPage() {
  const { tr } = usePageI18n(pageDict);
  const { localeHref } = useLang();

  const [tab, setTab] = useState<'calc' | 'conv' | 'cmp' | 'find'>('calc');

  // Calculator state
  const [cGame, setCGame] = useState('val');
  const [cYaw, setCYaw] = useState('0.022');
  const [cDpi, setCDpi] = useState('800');
  const [cSens, setCSens] = useState('0.5');
  const [cPad, setCPad] = useState('45');
  const [hist, setHist] = useState<SavedSetup[]>([]);
  const [toast, setToast] = useState('');

  // Converter state
  const [vGame, setVGame] = useState('val');
  const [vDpi, setVDpi] = useState('800');
  const [vSens, setVSens] = useState('0.5');
  const [vDpi2, setVDpi2] = useState('800');

  // Compare state
  const [aGame, setAGame] = useState('val');
  const [aDpi, setADpi] = useState('800');
  const [aSens, setASens] = useState('0.4');
  const [bGame, setBGame] = useState('val');
  const [bDpi, setBDpi] = useState('1600');
  const [bSens, setBSens] = useState('0.3');

  // Find state
  const [fGame, setFGame] = useState('val');
  const [fMode, setFMode] = useState<'edpi' | 'cm'>('edpi');
  const [fTarget, setFTarget] = useState('400');
  const [fDpi, setFDpi] = useState('800');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('fa-edpi-hist') || '[]');
      if (Array.isArray(saved)) setHist(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 1600);
  };

  const yawOf = (gid: string, customStr: string) => {
    if (gid === 'cus') return parseFloat(customStr) || 0;
    return GAMES.find((g) => g.id === gid)?.yaw ?? 0.022;
  };

  const calcResult = useMemo(() => {
    const yaw = yawOf(cGame, cYaw);
    const dpi = parseFloat(cDpi) || 0;
    const sens = parseFloat(cSens) || 0;
    const pad = parseFloat(cPad) || 0;
    const edpi = dpi * sens;
    const cm = cm360(yaw, sens, dpi);
    const ratio = pad > 0 ? cm / pad : NaN;
    const gameName = GAMES.find((g) => g.id === cGame)?.n ?? 'Valorant';
    return { gameName, dpi, sens, edpi, cm, pad, ratio };
  }, [cGame, cYaw, cDpi, cSens, cPad]);

  const convResult = useMemo(() => {
    const yaw = yawOf(vGame, '0.022');
    const dpi = parseFloat(vDpi) || 0;
    const sens = parseFloat(vSens) || 0;
    const dpi2 = parseFloat(vDpi2) || dpi;
    const cm = cm360(yaw, sens, dpi);
    const rows = GAMES.filter((g) => g.id !== 'cus').map((g) => {
      const s = (360 * 2.54) / (cm * (g.yaw ?? 0.022) * dpi2);
      return { name: g.n, sens: s, edpi: s * dpi2 };
    });
    return { cm, rows };
  }, [vGame, vDpi, vSens, vDpi2]);

  const cmpResult = useMemo(() => {
    const aCm = cm360(yawOf(aGame, '0.022'), parseFloat(aSens) || 0, parseFloat(aDpi) || 0);
    const aEdpi = (parseFloat(aDpi) || 0) * (parseFloat(aSens) || 0);
    const bCm = cm360(yawOf(bGame, '0.022'), parseFloat(bSens) || 0, parseFloat(bDpi) || 0);
    const bEdpi = (parseFloat(bDpi) || 0) * (parseFloat(bSens) || 0);
    return { aCm, aEdpi, bCm, bEdpi };
  }, [aGame, aDpi, aSens, bGame, bDpi, bSens]);

  const findResult = useMemo(() => {
    const yaw = yawOf(fGame, '0.022');
    const dpi = parseFloat(fDpi) || 0;
    const t = parseFloat(fTarget) || 0;
    const sens =
      fMode === 'edpi'
        ? dpi > 0
          ? t / dpi
          : NaN
        : t > 0 && dpi > 0
        ? (360 * 2.54) / (t * yaw * dpi)
        : NaN;
    const cm = cm360(yaw, sens, dpi);
    const rows = [400, 800, 1000, 1600, 3200].map((d) => ({
      dpi: d,
      sens: (360 * 2.54) / (cm * yaw * d),
    }));
    return { sens, cm, rows };
  }, [fGame, fMode, fTarget, fDpi]);

  const saveHistList = (next: SavedSetup[]) => {
    setHist(next);
    try {
      localStorage.setItem('fa-edpi-hist', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleSave = () => {
    if (!Number.isFinite(calcResult.cm)) {
      showToast(tr('Enter a valid DPI and sensitivity'));
      return;
    }
    const next = [
      {
        game: calcResult.gameName,
        dpi: calcResult.dpi,
        sens: calcResult.sens,
        edpi: calcResult.edpi,
        cm: calcResult.cm,
      },
      ...hist,
    ].slice(0, 10);
    saveHistList(next);
    showToast(tr('Saved'));
  };

  const handleCopy = async () => {
    const text = `${calcResult.gameName}: ${fmt(calcResult.dpi, 0)} DPI × ${fmt(calcResult.sens, 4)} sens = ${fmt(calcResult.edpi, 1)} eDPI (${fmt(calcResult.cm, 2)} cm/360)`;
    try {
      await navigator.clipboard.writeText(text);
      showToast(tr('Copied'));
    } catch {
      showToast(tr('Copy is blocked here. Select the numbers manually.'));
    }
  };

  return (
    <div className="fa-edpi-root">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <style>{`
        .fa-edpi-root {
          --edpi-bg: #f4f6f9;
          --edpi-surface: #ffffff;
          --edpi-ink: #12161c;
          --edpi-mute: #5a6472;
          --edpi-line: #d9dfe7;
          --edpi-acc: #2447f0;
          --edpi-acc-ink: #ffffff;
          --edpi-warn: #b86e00;
          color: var(--edpi-ink);
          font-family: "IBM Plex Sans", system-ui, sans-serif;
          line-height: 1.55;
        }
        html.dark .fa-edpi-root,
        [data-theme="dark"] .fa-edpi-root {
          --edpi-bg: #0d1117;
          --edpi-surface: #151b24;
          --edpi-ink: #e8ecf2;
          --edpi-mute: #97a2b2;
          --edpi-line: #27303d;
          --edpi-acc: #7b97ff;
          --edpi-acc-ink: #0d1117;
          --edpi-warn: #f0b24a;
        }
        .fa-edpi-wrap { max-width: 980px; margin: 0 auto; padding: 20px 18px 56px; }
        .fa-edpi-crumb { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--edpi-mute); margin-bottom: 12px; flex-wrap: wrap; }
        .fa-edpi-crumb a { color: var(--edpi-acc); text-decoration: none; font-weight: 500; }
        .fa-edpi-crumb a:hover { text-decoration: underline; }
        .fa-edpi-root h1 { font: 800 clamp(30px,5vw,44px)/1.08 "Bricolage Grotesque", system-ui, sans-serif; letter-spacing: -0.02em; margin: 6px 0 8px; }
        .fa-edpi-lead { color: var(--edpi-mute); max-width: 62ch; margin: 0 0 22px; }
        .fa-edpi-tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--edpi-line); margin-bottom: 22px; overflow-x: auto; }
        .fa-edpi-tab { background: none; border: 0; border-bottom: 3px solid transparent; padding: 10px 14px; cursor: pointer; color: var(--edpi-mute); font-weight: 500; white-space: nowrap; }
        .fa-edpi-tab[aria-selected="true"] { color: var(--edpi-ink); border-color: var(--edpi-acc); }
        .fa-edpi-grid { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.1fr); gap: 22px; }
        @media (max-width: 760px) { .fa-edpi-grid { grid-template-columns: 1fr; } }
        .fa-edpi-card { background: var(--edpi-surface); border: 1px solid var(--edpi-line); border-radius: 12px; padding: 18px; }
        .fa-edpi-card h2 { font: 600 17px "Bricolage Grotesque", system-ui, sans-serif; margin: 0 0 12px; }
        .fa-edpi-root label { display: block; font-size: 14px; color: var(--edpi-mute); margin: 12px 0 4px; }
        .fa-edpi-root input, .fa-edpi-root select { width: 100%; background: var(--edpi-bg); border: 1px solid var(--edpi-line); border-radius: 8px; padding: 9px 11px; color: var(--edpi-ink); }
        .fa-edpi-root input:focus, .fa-edpi-root select:focus { border-color: var(--edpi-acc); outline: none; }
        .fa-edpi-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .fa-edpi-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
        .fa-edpi-chip { background: var(--edpi-bg); border: 1px solid var(--edpi-line); border-radius: 99px; padding: 3px 11px; font-size: 13px; cursor: pointer; color: var(--edpi-ink); }
        .fa-edpi-chip:hover { border-color: var(--edpi-acc); }
        .fa-edpi-big { font: 800 clamp(48px,9vw,80px)/1 "Bricolage Grotesque", system-ui, sans-serif; letter-spacing: -0.03em; margin: 4px 0 6px; font-variant-numeric: tabular-nums; }
        .fa-edpi-sub { color: var(--edpi-mute); font-size: 14px; }
        .fa-edpi-stats { display: grid; grid-template-columns: repeat(2,1fr); gap: 10px; margin-top: 16px; }
        .fa-edpi-stat { border: 1px solid var(--edpi-line); border-radius: 10px; padding: 10px 12px; }
        .fa-edpi-stat b { display: block; font: 600 20px "Bricolage Grotesque", system-ui, sans-serif; font-variant-numeric: tabular-nums; }
        .fa-edpi-stat span { font-size: 13px; color: var(--edpi-mute); }
        .fa-edpi-pad { margin-top: 18px; }
        .fa-edpi-padbar { height: 16px; background: var(--edpi-bg); border: 1px solid var(--edpi-line); border-radius: 99px; overflow: hidden; margin-top: 6px; }
        .fa-edpi-padbar i { display: block; height: 100%; background: var(--edpi-acc); transition: width 0.25s; }
        .fa-edpi-padbar i.over { background: var(--edpi-warn); }
        .fa-edpi-tag { display: inline-block; padding: 2px 10px; border-radius: 99px; font-size: 13px; font-weight: 600; background: var(--edpi-bg); border: 1px solid var(--edpi-line); }
        .fa-edpi-btn { background: var(--edpi-surface); border: 1px solid var(--edpi-line); border-radius: 8px; padding: 7px 12px; cursor: pointer; color: var(--edpi-ink); }
        .fa-edpi-btn:hover { border-color: var(--edpi-acc); }
        .fa-edpi-btn.pri { background: var(--edpi-acc); border-color: var(--edpi-acc); color: var(--edpi-acc-ink); font-weight: 600; }
        .fa-edpi-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
        .fa-edpi-note { font-size: 13px; color: var(--edpi-mute); margin-top: 14px; }
        .fa-edpi-verdict { margin-top: 22px; padding: 14px; border-radius: 10px; border: 1px solid var(--edpi-line); background: var(--edpi-surface); }
        .fa-edpi-hist { list-style: none; padding: 0; margin: 0; }
        .fa-edpi-hist li { display: flex; justify-content: space-between; gap: 10px; padding: 7px 0; border-bottom: 1px solid var(--edpi-line); font-size: 14px; }
        .fa-edpi-hist button { background: none; border: 0; color: var(--edpi-acc); cursor: pointer; padding: 0; }
        .fa-edpi-scroll { overflow-x: auto; }
        .fa-edpi-root table { width: 100%; border-collapse: collapse; font-size: 14px; font-variant-numeric: tabular-nums; }
        .fa-edpi-root th, .fa-edpi-root td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--edpi-line); }
        .fa-edpi-root th { color: var(--edpi-mute); font-weight: 500; }
        .fa-edpi-article { margin-top: 40px; max-width: 72ch; }
        .fa-edpi-article h2 { font: 800 24px/1.2 "Bricolage Grotesque", system-ui, sans-serif; margin: 30px 0 10px; }
        .fa-edpi-article ul, .fa-edpi-article ol { padding-left: 22px; margin: 8px 0; }
        .fa-edpi-article li { margin: 6px 0; }
        .fa-edpi-formula { background: var(--edpi-surface); border: 1px solid var(--edpi-line); border-left: 4px solid var(--edpi-acc); border-radius: 8px; padding: 12px 16px; font-weight: 600; margin: 14px 0; }
        .fa-edpi-faq { margin-top: 36px; }
        .fa-edpi-faq h2 { font: 800 24px "Bricolage Grotesque", system-ui, sans-serif; margin-bottom: 12px; }
        .fa-edpi-faq details { border-bottom: 1px solid var(--edpi-line); padding: 10px 0; }
        .fa-edpi-faq summary { cursor: pointer; font-weight: 600; }
        .fa-edpi-faq p { color: var(--edpi-mute); margin: 8px 0 0; max-width: 70ch; }
        .fa-edpi-toast { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); background: var(--edpi-ink); color: var(--edpi-bg); padding: 8px 16px; border-radius: 99px; font-size: 14px; z-index: 9999; }
      `}</style>

      <div className="fa-edpi-wrap">
        <nav className="fa-edpi-crumb" aria-label="Breadcrumb">
          <Link href={localeHref('/')}>{tr('Home')}</Link>
          <span>/</span>
          <Link href={localeHref('/aim')}>{tr('Aim & Reaction')}</Link>
          <span>/</span>
          <span>{tr('eDPI Calculator')}</span>
        </nav>

        <h1>{tr('eDPI calculator')}</h1>
        <p className="fa-edpi-lead">
          {tr('Work out your eDPI and cm/360, convert sensitivity between FPS games, compare two setups, and keep the same aim feel at any DPI.')}
        </p>

        <div className="fa-edpi-tabs" role="tablist">
          {([
            ['calc', 'Calculator'],
            ['conv', 'Game converter'],
            ['cmp', 'Compare setups'],
            ['find', 'Find my sens'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className="fa-edpi-tab"
              onClick={() => setTab(id)}
            >
              {tr(label)}
            </button>
          ))}
        </div>

        {/* CALCULATOR */}
        {tab === 'calc' && (
          <section>
            <div className="fa-edpi-grid">
              <div className="fa-edpi-card">
                <h2>{tr('Your setup')}</h2>
                <label htmlFor="c-game">{tr('Game')}</label>
                <select id="c-game" value={cGame} onChange={(e) => setCGame(e.target.value)}>
                  {GAMES.map((g) => (
                    <option key={g.id} value={g.id}>{tr(g.n)}</option>
                  ))}
                </select>
                {cGame === 'cus' && (
                  <div>
                    <label htmlFor="c-yaw">{tr('Custom yaw (degrees per count)')}</label>
                    <input id="c-yaw" type="number" step="any" value={cYaw} onChange={(e) => setCYaw(e.target.value)} />
                  </div>
                )}
                <div className="fa-edpi-row">
                  <div>
                    <label htmlFor="c-dpi">{tr('Mouse DPI')}</label>
                    <input id="c-dpi" type="number" min="1" step="any" value={cDpi} onChange={(e) => setCDpi(e.target.value)} />
                  </div>
                  <div>
                    <label htmlFor="c-sens">{tr('In-game sensitivity')}</label>
                    <input id="c-sens" type="number" min="0" step="any" value={cSens} onChange={(e) => setCSens(e.target.value)} />
                  </div>
                </div>
                <div className="fa-edpi-chips">
                  {[400, 800, 1000, 1600, 3200].map((d) => (
                    <button key={d} type="button" className="fa-edpi-chip" onClick={() => setCDpi(String(d))}>
                      {d} DPI
                    </button>
                  ))}
                </div>
                <label htmlFor="c-pad">{tr('Mousepad width (cm)')}</label>
                <input id="c-pad" type="number" min="1" step="any" value={cPad} onChange={(e) => setCPad(e.target.value)} />
                <div className="fa-edpi-actions">
                  <button className="fa-edpi-btn pri" type="button" onClick={handleSave}>{tr('Save to history')}</button>
                  <button className="fa-edpi-btn" type="button" onClick={handleCopy}>{tr('Copy result')}</button>
                </div>
              </div>

              <div className="fa-edpi-card">
                <div className="fa-edpi-sub">{tr('Your eDPI')}</div>
                <div className="fa-edpi-big">{fmt(calcResult.edpi, 1)}</div>
                <span className="fa-edpi-tag">{tr(classifyKey(calcResult.cm))}</span>
                <div className="fa-edpi-stats">
                  <div className="fa-edpi-stat"><b>{fmt(calcResult.cm, 2)}</b><span>{tr('cm per 360°')}</span></div>
                  <div className="fa-edpi-stat"><b>{fmt(calcResult.cm / 2.54, 2)}</b><span>{tr('inches per 360°')}</span></div>
                  <div className="fa-edpi-stat"><b>{fmt(calcResult.cm / 2, 2)}</b><span>{tr('cm per 180°')}</span></div>
                  <div className="fa-edpi-stat"><b>{fmt(360 / calcResult.cm, 2)}</b><span>{tr('degrees per cm')}</span></div>
                </div>
                <div className="fa-edpi-pad">
                  <div className="fa-edpi-sub">
                    {Number.isFinite(calcResult.ratio)
                      ? calcResult.ratio > 1
                        ? `${tr('A full turn needs')} ${fmt(calcResult.ratio, 1)} ${tr('pad widths, so expect to lift and reset the mouse.')}`
                        : `${tr('A full 360° uses')} ${fmt(calcResult.ratio * 100, 0)}% ${tr('of your')} ${fmt(calcResult.pad, 0)} cm ${tr('pad.')}`
                      : ''}
                  </div>
                  <div className="fa-edpi-padbar">
                    <i
                      className={calcResult.ratio > 1 ? 'over' : ''}
                      style={{ width: Number.isFinite(calcResult.ratio) ? `${Math.min(calcResult.ratio, 1) * 100}%` : '0%' }}
                    />
                  </div>
                </div>
                <p className="fa-edpi-note">
                  {tr('eDPI = DPI × in-game sensitivity. cm/360 is the better number for comparing across games, because eDPI only compares fairly inside one game.')}
                </p>
              </div>
            </div>

            <div className="fa-edpi-card" style={{ marginTop: 22 }}>
              <h2>{tr('Saved setups')}</h2>
              {hist.length > 0 ? (
                <ul className="fa-edpi-hist">
                  {hist.map((h, i) => (
                    <li key={i}>
                      <span>
                        {h.game}: {fmt(h.dpi, 0)} DPI × {fmt(h.sens, 4)} = <b>{fmt(h.edpi, 1)}</b> eDPI, {fmt(h.cm, 1)} cm/360
                      </span>
                      <span>
                        <button
                          type="button"
                          onClick={() => {
                            const found = GAMES.find((g) => g.n === h.game);
                            setCGame(found?.id ?? 'val');
                            setCDpi(String(h.dpi));
                            setCSens(String(h.sens));
                          }}
                        >
                          {tr('Load')}
                        </button>
                        {' · '}
                        <button
                          type="button"
                          onClick={() => saveHistList(hist.filter((_, idx) => idx !== i))}
                        >
                          {tr('Delete')}
                        </button>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="fa-edpi-note">{tr('Nothing saved yet. Press “Save to history” to keep a setup in this browser.')}</p>
              )}
            </div>
          </section>
        )}

        {/* CONVERTER */}
        {tab === 'conv' && (
          <section className="fa-edpi-grid">
            <div className="fa-edpi-card">
              <h2>{tr('Convert from')}</h2>
              <label htmlFor="v-game">{tr('Game')}</label>
              <select id="v-game" value={vGame} onChange={(e) => setVGame(e.target.value)}>
                {GAMES.filter((g) => g.id !== 'cus').map((g) => (
                  <option key={g.id} value={g.id}>{g.n}</option>
                ))}
              </select>
              <div className="fa-edpi-row">
                <div>
                  <label htmlFor="v-dpi">{tr('Mouse DPI')}</label>
                  <input id="v-dpi" type="number" min="1" step="any" value={vDpi} onChange={(e) => setVDpi(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="v-sens">{tr('Sensitivity')}</label>
                  <input id="v-sens" type="number" min="0" step="any" value={vSens} onChange={(e) => setVSens(e.target.value)} />
                </div>
              </div>
              <p className="fa-edpi-note">
                {tr('Every game on the right matches this cm/360 at the DPI you pick. Values are rounded to 4 decimals; most games accept fewer.')}
              </p>
              <label htmlFor="v-dpi2">{tr('Convert at DPI')}</label>
              <input id="v-dpi2" type="number" min="1" step="any" value={vDpi2} onChange={(e) => setVDpi2(e.target.value)} />
            </div>

            <div className="fa-edpi-card">
              <h2>{tr('Equivalent sensitivity')}</h2>
              <div className="fa-edpi-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>{tr('Game')}</th>
                      <th>{tr('Sensitivity')}</th>
                      <th>eDPI</th>
                    </tr>
                  </thead>
                  <tbody>
                    {convResult.rows.map((r) => (
                      <tr key={r.name}>
                        <td>{r.name}</td>
                        <td><b>{fmt(r.sens, 4)}</b></td>
                        <td>{fmt(r.edpi, 1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="fa-edpi-stat" style={{ marginTop: 14 }}>
                <b>{fmt(convResult.cm, 2)}</b>
                <span>{tr('cm per 360° (shared by all rows)')}</span>
              </div>
            </div>
          </section>
        )}

        {/* COMPARE */}
        {tab === 'cmp' && (
          <section>
            <div className="fa-edpi-grid">
              <div className="fa-edpi-card">
                <h2>{tr('Setup A')}</h2>
                <label htmlFor="a-game">{tr('Game')}</label>
                <select id="a-game" value={aGame} onChange={(e) => setAGame(e.target.value)}>
                  {GAMES.filter((g) => g.id !== 'cus').map((g) => (
                    <option key={g.id} value={g.id}>{g.n}</option>
                  ))}
                </select>
                <div className="fa-edpi-row">
                  <div><label htmlFor="a-dpi">DPI</label><input id="a-dpi" type="number" min="1" step="any" value={aDpi} onChange={(e) => setADpi(e.target.value)} /></div>
                  <div><label htmlFor="a-sens">{tr('Sensitivity')}</label><input id="a-sens" type="number" min="0" step="any" value={aSens} onChange={(e) => setASens(e.target.value)} /></div>
                </div>
                <div className="fa-edpi-stats">
                  <div className="fa-edpi-stat"><b>{fmt(cmpResult.aEdpi, 1)}</b><span>eDPI</span></div>
                  <div className="fa-edpi-stat"><b>{fmt(cmpResult.aCm, 2)}</b><span>cm/360</span></div>
                </div>
              </div>

              <div className="fa-edpi-card">
                <h2>{tr('Setup B')}</h2>
                <label htmlFor="b-game">{tr('Game')}</label>
                <select id="b-game" value={bGame} onChange={(e) => setBGame(e.target.value)}>
                  {GAMES.filter((g) => g.id !== 'cus').map((g) => (
                    <option key={g.id} value={g.id}>{g.n}</option>
                  ))}
                </select>
                <div className="fa-edpi-row">
                  <div><label htmlFor="b-dpi">DPI</label><input id="b-dpi" type="number" min="1" step="any" value={bDpi} onChange={(e) => setBDpi(e.target.value)} /></div>
                  <div><label htmlFor="b-sens">{tr('Sensitivity')}</label><input id="b-sens" type="number" min="0" step="any" value={bSens} onChange={(e) => setBSens(e.target.value)} /></div>
                </div>
                <div className="fa-edpi-stats">
                  <div className="fa-edpi-stat"><b>{fmt(cmpResult.bEdpi, 1)}</b><span>eDPI</span></div>
                  <div className="fa-edpi-stat"><b>{fmt(cmpResult.bCm, 2)}</b><span>cm/360</span></div>
                </div>
              </div>
            </div>

            <div className="fa-edpi-verdict">
              {(() => {
                if (!Number.isFinite(cmpResult.aCm) || !Number.isFinite(cmpResult.bCm)) {
                  return tr('Enter valid values for both setups.');
                }
                const r = cmpResult.aCm / cmpResult.bCm;
                const diff = Math.abs(1 - r) * 100;
                let msg = '';
                if (diff < 1) {
                  msg = tr('These setups turn the same distance. Your aim should feel the same.');
                } else if (r > 1) {
                  msg = `${tr('Setup B is faster.')} ${fmt(cmpResult.bCm, 1)} cm vs ${fmt(cmpResult.aCm, 1)} cm (~${fmt((r - 1) * 100, 0)}% ${tr('less hand movement than A')}).`;
                } else {
                  msg = `${tr('Setup A is faster.')} ${fmt(cmpResult.aCm, 1)} cm vs ${fmt(cmpResult.bCm, 1)} cm (~${fmt((1 / r - 1) * 100, 0)}% ${tr('less hand movement than B')}).`;
                }
                if (aGame !== bGame) {
                  msg += ' ' + tr('The games differ, so compare cm/360 rather than eDPI.');
                }
                return msg;
              })()}
            </div>
          </section>
        )}

        {/* FIND */}
        {tab === 'find' && (
          <section className="fa-edpi-grid">
            <div className="fa-edpi-card">
              <h2>{tr('What do you want to hit?')}</h2>
              <label htmlFor="f-game">{tr('Game')}</label>
              <select id="f-game" value={fGame} onChange={(e) => setFGame(e.target.value)}>
                {GAMES.filter((g) => g.id !== 'cus').map((g) => (
                  <option key={g.id} value={g.id}>{g.n}</option>
                ))}
              </select>
              <label htmlFor="f-mode">{tr('Target type')}</label>
              <select id="f-mode" value={fMode} onChange={(e) => setFMode(e.target.value as 'edpi' | 'cm')}>
                <option value="edpi">{tr('A target eDPI')}</option>
                <option value="cm">{tr('A target cm/360')}</option>
              </select>
              <div className="fa-edpi-row">
                <div>
                  <label htmlFor="f-target">{fMode === 'edpi' ? tr('Target eDPI') : tr('Target cm/360')}</label>
                  <input id="f-target" type="number" min="0" step="any" value={fTarget} onChange={(e) => setFTarget(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="f-dpi">{tr('Mouse DPI')}</label>
                  <input id="f-dpi" type="number" min="1" step="any" value={fDpi} onChange={(e) => setFDpi(e.target.value)} />
                </div>
              </div>
              <div className="fa-edpi-stat" style={{ marginTop: 16 }}>
                <b>{fmt(findResult.sens, 4)}</b>
                <span>{tr('in-game sensitivity needed')}</span>
              </div>
              <div className="fa-edpi-stat" style={{ marginTop: 10 }}>
                <b>{fmt(findResult.cm, 2)}</b>
                <span>{tr('resulting cm/360')}</span>
              </div>
            </div>

            <div className="fa-edpi-card">
              <h2>{tr('Same feel at other DPI')}</h2>
              <div className="fa-edpi-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>DPI</th>
                      <th>{tr('Sensitivity')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {findResult.rows.map((r) => (
                      <tr key={r.dpi}>
                        <td>{r.dpi}</td>
                        <td><b>{fmt(r.sens, 4)}</b></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="fa-edpi-note">{tr('Higher DPI with lower sens gives the same cm/360. Pick the DPI your mouse sensor tracks cleanly.')}</p>
            </div>
          </section>
        )}

        <article className="fa-edpi-article">
          <h2>{tr('What is eDPI in gaming? The complete guide to effective sensitivity')}</h2>
          <p>{tr('If you have ever looked up the settings of your favorite esports pro, you have likely seen a number listed next to eDPI. DPI (dots per inch) measures how sensitive your mouse hardware is. eDPI (effective dots per inch) is your true overall mouse sensitivity inside a specific game.')}</p>
          <p>{tr('Knowing your eDPI is the easiest way to compare settings with other players, build consistent muscle memory, and dial in precise aim.')}</p>

          <h2>{tr('What does eDPI stand for?')}</h2>
          <p>{tr('eDPI stands for effective dots per inch. Two players can use completely different mouse DPIs and in-game sensitivity sliders yet still move their crosshair the same distance on screen. eDPI combines both numbers into one metric for a specific game, which removes the guesswork when sharing or copying settings.')}</p>

          <h2>{tr('How to calculate eDPI (with examples)')}</h2>
          <p>{tr('The formula is simple:')}</p>
          <div className="fa-edpi-formula">{tr('eDPI = Mouse DPI × In-Game Sensitivity')}</div>
          <ul>
            <li><b>{tr('Player A:')}</b> {tr('800 DPI and 0.40 sensitivity in Valorant. 800 × 0.40 = 320 eDPI.')}</li>
            <li><b>{tr('Player B:')}</b> {tr('1600 DPI and 0.20 sensitivity in Valorant. 1600 × 0.20 = 320 eDPI.')}</li>
          </ul>
          <p>{tr('Player B’s mouse hardware is twice as sensitive as Player A’s, but their effective sensitivity is identical. Moving the mouse 10 inches across the pad turns both characters the same number of degrees.')}</p>

          <h2>{tr('Why does eDPI matter for gamers?')}</h2>
          <ul>
            <li><b>{tr('True apples-to-apples comparisons:')}</b> {tr('raw in-game sensitivity means little without the mouse DPI. eDPI gives the complete picture.')}</li>
            <li><b>{tr('Easy hardware upgrades:')}</b> {tr('moving from 400 DPI to 1600 DPI on a new mouse? Use your eDPI to find the new sensitivity: Target eDPI ÷ New DPI = New Sensitivity.')}</li>
            <li><b>{tr('Consistent muscle memory:')}</b> {tr('keeping your eDPI in a range that suits you prevents over-flicking (too high) or struggling to track fast targets (too low).')}</li>
          </ul>

          <h2>{tr('Average pro eDPI ranges by game')}</h2>
          <p>{tr('Every game engine uses a different sensitivity scale, so eDPI is not universal. 400 eDPI in Valorant feels very different from 400 eDPI in Counter-Strike 2. These are the typical competitive ranges used by professional players:')}</p>
          <div className="fa-edpi-scroll">
            <table>
              <thead>
                <tr>
                  <th>{tr('Game')}</th>
                  <th>{tr('Average pro eDPI range')}</th>
                  <th>{tr('Common sweet spot')}</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Valorant</td><td>200 – 400</td><td>~280</td></tr>
                <tr><td>Counter-Strike 2 (CS2)</td><td>600 – 1,200</td><td>~800</td></tr>
                <tr><td>Apex Legends</td><td>1,000 – 1,600</td><td>~1,200</td></tr>
                <tr><td>Overwatch 2</td><td>3,200 – 5,600</td><td>~4,000</td></tr>
                <tr><td>Fortnite</td><td>40 – 80</td><td>~56</td></tr>
              </tbody>
            </table>
          </div>
          <p className="fa-edpi-note">{tr('For Fortnite, multiply your DPI by your X/Y sensitivity percentage as a decimal. For example, 800 DPI × 0.07 (7%) = 56 eDPI.')}</p>

          <h2>{tr('How to find your perfect eDPI')}</h2>
          <ol>
            <li><b>{tr('Start with a baseline.')}</b> {tr('Set your mouse to a standard gaming DPI. 800 and 1600 are the most popular.')}</li>
            <li><b>{tr('Test a 180-degree turn.')}</b> {tr('Put the mouse on one side of the pad and swipe across to the other. A comfortable full swipe should turn your character roughly 180 to 270 degrees.')}</li>
            <li><b>{tr('Fine-tune in practice mode.')}</b> {tr('Track a moving bot’s head while strafing left and right. If the crosshair lags behind the target, raise your eDPI. If it jitters past the target, lower it.')}</li>
            <li><b>{tr('Stick with it.')}</b> {tr('Once you find a comfortable number, avoid changing it daily so your muscle memory can develop.')}</li>
          </ol>
        </article>

        <section className="fa-edpi-faq">
          <h2>{tr('Frequently asked questions')}</h2>
          <details>
            <summary>{tr('Is a higher or lower eDPI better?')}</summary>
            <p>{tr('Neither is strictly better, because it depends on your playstyle and the game. Lower eDPI offers more precision in tactical shooters like Valorant and CS2, where headshots matter most. Higher eDPI makes it easier to track fast, vertical movement in games like Apex Legends or Overwatch 2.')}</p>
          </details>
          <details>
            <summary>{tr('Does Windows pointer speed affect eDPI?')}</summary>
            <p>{tr('In most modern competitive shooters, which use Raw Input by default, Windows pointer speed does not affect your eDPI or in-game sensitivity. For games that do not use raw input, keep Windows mouse speed at the default 6/11 setting with “Enhance pointer precision” turned off.')}</p>
          </details>
          <details>
            <summary>{tr('Can I use the same eDPI across different games?')}</summary>
            <p>{tr('No. Games use different sensitivity multipliers, so 800 eDPI in CS2 does not equal 800 eDPI in Valorant. To transfer your sensitivity between titles, match your cm/360 (how many centimeters it takes to do a full 360-degree turn) instead of the eDPI number. The Game converter tab above does this for you.')}</p>
          </details>
          <details>
            <summary>{tr('What is the difference between DPI and eDPI?')}</summary>
            <p>{tr('DPI is a hardware setting on your mouse that sets how far your cursor moves per inch of physical movement. eDPI is a calculated number (DPI × in-game sensitivity) that reflects your overall sensitivity inside a specific game.')}</p>
          </details>
          <details>
            <summary>{tr('Is 800 DPI or 1600 DPI better for the same eDPI?')}</summary>
            <p>{tr('If your eDPI stays the same (for example, 800 DPI at 0.5 sens vs. 1600 DPI at 0.25 sens), your turn distance is identical. 1600 DPI can give smoother micro-adjustments on modern high-refresh-rate monitors.')}</p>
          </details>
          <details>
            <summary>{tr('How accurate is the game converter?')}</summary>
            <p>{tr('It uses each game’s yaw value, the degrees turned per mouse count at sensitivity 1. It matches horizontal turning only. Zoom and scope sensitivity use separate multipliers that this tool does not change.')}</p>
          </details>
        </section>
      </div>

      {toast && <div className="fa-edpi-toast" role="status">{toast}</div>}
    </div>
  );
}
