"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLang } from '../contexts/LanguageContext';

const RATES = [125, 250, 500, 1000, 2000, 4000, 8000];
const RUNS_KEY = 'fa-drop-runs';

interface DropEvent {
  sec: string;
  gap: string;
  missed: number;
}

interface TestState {
  last: number;
  t0: number;
  exp: number;
  cal: number[];
  recent: number[];
  iv: number[];
  miss: number;
  drops: DropEvent[];
  max: number;
  scope: Array<[number, boolean]>;
}

interface StatsResult {
  n: number;
  loss: number;
  hz: number;
  jit: number;
  p99: number;
  max: number;
}

type SavedRun = [string, string, number, string, string];

function snap(ms: number): number {
  return (
    1000 /
    RATES.reduce((a, b) =>
      Math.abs(Math.log((b * ms) / 1000)) < Math.abs(Math.log((a * ms) / 1000)) ? b : a
    )
  );
}

function makeFresh(rateValue: number): TestState {
  return {
    last: 0,
    t0: 0,
    exp: rateValue ? 1000 / rateValue : 0,
    cal: [],
    recent: [],
    iv: [],
    miss: 0,
    drops: [],
    max: 0,
    scope: [],
  };
}

function computeStats(s: TestState): StatsResult | null {
  const n = s.iv.length;
  if (!n) return null;
  const sorted = [...s.iv].sort((a, b) => a - b);
  const mean = sorted.reduce((a, b) => a + b, 0) / n;
  const variance = sorted.reduce((a, b) => a + (b - mean) ** 2, 0) / n;
  return {
    n,
    loss: (s.miss / (n + s.miss)) * 100,
    hz: 1000 / sorted[n >> 1],
    jit: Math.sqrt(variance),
    p99: sorted[Math.floor(n * 0.99)],
    max: s.max,
  };
}

export default function MousePacketLossPage() {
  const { localeHref } = useLang();
  const arenaRef = useRef<HTMLCanvasElement | null>(null);
  const scopeRef = useRef<HTMLCanvasElement | null>(null);
  const histRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<AudioContext | null>(null);

  const stateRef = useRef<TestState>(makeFresh(0));
  const runningRef = useRef(false);
  const trailRef = useRef<Array<[number, number]>>([]);
  const rateRef = useRef(0);
  const durRef = useRef(30);
  const sensRef = useRef(2.2);
  const beepRef = useRef(false);
  const tagRef = useRef('');

  const [rate, setRate] = useState(0);
  const [dur, setDur] = useState(30);
  const [sens, setSens] = useState(2.2);
  const [tag, setTag] = useState('');
  const [beepOn, setBeepOn] = useState(false);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState(
    'Ready. Shortcut: Space starts or stops, R resets, Esc unlocks.'
  );
  const [timeLeft, setTimeLeft] = useState('–');
  const [stats, setStats] = useState<StatsResult | null>(null);
  const [miss, setMiss] = useState(0);
  const [dropCount, setDropCount] = useState(0);
  const [dropLog, setDropLog] = useState<DropEvent[]>([]);
  const [verdict, setVerdict] = useState<{
    title?: string;
    text: string;
    color?: string;
  }>({ text: 'Your result appears here after a test.' });
  const [runs, setRuns] = useState<SavedRun[]>([]);

  useEffect(() => {
    rateRef.current = rate;
  }, [rate]);
  useEffect(() => {
    durRef.current = dur;
  }, [dur]);
  useEffect(() => {
    sensRef.current = sens;
  }, [sens]);
  useEffect(() => {
    beepRef.current = beepOn;
  }, [beepOn]);
  useEffect(() => {
    tagRef.current = tag;
  }, [tag]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(RUNS_KEY) || '[]');
      if (Array.isArray(saved)) setRuns(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistRuns = (nextRuns: SavedRun[]) => {
    setRuns(nextRuns);
    try {
      localStorage.setItem(RUNS_KEY, JSON.stringify(nextRuns));
    } catch {
      // ignore storage errors
    }
  };

  const syncMetrics = () => {
    const s = stateRef.current;
    const q = computeStats(s);
    setMiss(s.miss);
    setDropCount(s.drops.length);
    setStats(q);
    if (s.drops.length > 0) {
      setDropLog(s.drops.slice(-200).reverse());
    } else {
      setDropLog([]);
    }
  };

  const playBeep = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioRef.current) audioRef.current = new AudioCtx();
      const ctx = audioRef.current;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      g.gain.value = 0.05;
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.05);
    } catch {
      // ignore audio errors
    }
  };

  const toggleTest = () => {
    if (!runningRef.current) {
      stateRef.current = makeFresh(rateRef.current);
      trailRef.current = [];
      setDropLog([]);
      setMiss(0);
      setDropCount(0);
      setStats(null);
      runningRef.current = true;
      setRunning(true);
      setVerdict({ text: 'Testing…' });
      return;
    }

    runningRef.current = false;
    setRunning(false);
    setTimeLeft('–');
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    const q = computeStats(stateRef.current);
    syncMetrics();

    if (!q || q.n < 500) {
      setVerdict({
        text: 'Not enough data. Start again and keep the mouse moving quickly for the whole test.',
      });
      setStatus('Test stopped.');
      return;
    }

    const [name, color, tip] =
      q.loss < 0.5
        ? ['Excellent', '#0b7d6e', 'No meaningful drops detected.']
        : q.loss < 2
          ? ['Good', '#0b7d6e', 'A few gaps. Most people won’t notice them.']
          : q.loss < 5
            ? [
                'Unstable',
                '#d92d35',
                'You may feel stutter. Move the receiver closer and retest.',
              ]
            : [
                'Poor',
                '#d92d35',
                'Many gaps. Try the fixes below and compare with a wired run.',
              ];

    setVerdict({
      title: `${name}: ${q.loss.toFixed(2)}% estimated drops.`,
      text: tip,
      color,
    });
    setStatus('Test finished and saved.');

    const label = tagRef.current.trim() || `Run ${runs.length + 1}`;
    const entry: SavedRun = [
      label,
      `${q.loss.toFixed(2)}%`,
      Math.round(q.hz),
      q.jit.toFixed(2),
      q.max.toFixed(1),
    ];
    persistRuns([entry, ...runs].slice(0, 20));
  };

  const resetTest = () => {
    runningRef.current = false;
    setRunning(false);
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    stateRef.current = makeFresh(rateRef.current);
    trailRef.current = [];
    setDropLog([]);
    setMiss(0);
    setDropCount(0);
    setStats(null);
    setTimeLeft('–');
    setVerdict({ text: 'Your result appears here after a test.' });
    setStatus('Ready.');
  };

  const lockCursor = async () => {
    if (!runningRef.current) {
      toggleTest();
    }
    const arena = arenaRef.current;
    if (!arena) return;
    try {
      await (arena as HTMLCanvasElement & { requestPointerLock: (opts?: { unadjustedMovement?: boolean }) => Promise<void> | void }).requestPointerLock({ unadjustedMovement: true });
    } catch {
      try {
        await arena.requestPointerLock();
      } catch {
        setStatus('This browser couldn’t lock the cursor.');
      }
    }
  };

  const toggleRef = useRef(toggleTest);
  const resetRef = useRef(resetTest);
  const syncRef = useRef(syncMetrics);
  toggleRef.current = toggleTest;
  resetRef.current = resetTest;
  syncRef.current = syncMetrics;

  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const feed = (e: PointerEvent) => {
      const s = stateRef.current;
      const t = e.timeStamp;
      const d = t - s.last;
      if (!s.last) {
        s.last = t;
        return;
      }
      if (d <= 0) return;
      s.last = t;
      if (d > 100) {
        s.recent = [];
        return;
      }
      if (!s.t0) s.t0 = t;
      if (!s.exp) {
        if (d < 20) s.cal.push(d);
        if (s.cal.length >= 300) {
          const c = [...s.cal].sort((a, b) => a - b);
          s.exp = snap(c[150]);
        }
        return;
      }
      const streaming =
        s.recent.length >= 8 && s.recent.filter((x) => x <= s.exp * 1.5).length >= 6;
      s.recent.push(d);
      if (s.recent.length > 8) s.recent.shift();
      if (!streaming) return;
      if (s.iv.length < 500000) s.iv.push(d);
      s.max = Math.max(s.max, d);
      const bad = d > s.exp * sensRef.current;
      s.scope.push([d, bad]);
      if (s.scope.length > 400) s.scope.shift();
      if (bad) {
        const m = Math.max(1, Math.round(d / s.exp) - 1);
        const sec = ((t - s.t0) / 1000).toFixed(2);
        s.miss += m;
        s.drops.push({ sec, gap: d.toFixed(2), missed: m });
        if (beepRef.current) playBeep();
      }
    };

    const eventName =
      'onpointerrawupdate' in window && window.isSecureContext
        ? 'pointerrawupdate'
        : 'pointermove';

    const onRaw = (ev: Event) => {
      const e = ev as PointerEvent;
      if (!runningRef.current || e.pointerType !== 'mouse') return;
      const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      if (list.length) {
        list.forEach((ce) => feed(ce));
      } else {
        feed(e);
      }
    };

    const onMove = (e: PointerEvent) => {
      let x = e.offsetX;
      let y = e.offsetY;
      const w = arena.clientWidth || 1;
      const h = arena.clientHeight || 1;
      if (document.pointerLockElement === arena) {
        const prev = trailRef.current[trailRef.current.length - 1] || [w / 2, h / 2];
        x = (prev[0] + e.movementX + w) % w;
        y = (prev[1] + e.movementY + h) % h;
      }
      trailRef.current.push([x, y]);
      if (trailRef.current.length > 60) trailRef.current.shift();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.matches('input, select, textarea, summary') ||
        e.ctrlKey ||
        e.metaKey
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        if (!e.repeat) toggleRef.current();
      }
      if (e.code === 'KeyR') {
        resetRef.current();
      }
    };

    arena.addEventListener(eventName, onRaw);
    arena.addEventListener('pointermove', onMove);
    window.addEventListener('keydown', onKeyDown);

    const setupCanvas = (c: HTMLCanvasElement) => {
      const w = c.clientWidth || 300;
      const h = c.clientHeight || 150;
      const k = window.devicePixelRatio || 1;
      if (c.width !== Math.round(w * k) || c.height !== Math.round(h * k)) {
        c.width = Math.round(w * k);
        c.height = Math.round(h * k);
      }
      const g = c.getContext('2d');
      if (!g) return null;
      g.setTransform(k, 0, 0, k, 0, 0);
      g.clearRect(0, 0, w, h);
      g.font = '12px Barlow, sans-serif';
      return { g, w, h };
    };

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      const s = stateRef.current;
      if (arenaRef.current) {
        const res = setupCanvas(arenaRef.current);
        if (res) {
          const { g, w, h } = res;
          g.strokeStyle = '#cfd5e3';
          g.beginPath();
          g.arc(w / 2, h / 2, h * 0.35, 0, Math.PI * 2);
          g.stroke();

          const trail = trailRef.current;
          g.strokeStyle = '#2f4bff';
          g.lineWidth = 3;
          g.beginPath();
          trail.forEach((p, i) => {
            if (i === 0) {
              g.moveTo(p[0], p[1]);
            } else if (
              Math.abs(p[0] - trail[i - 1][0]) > w / 2 ||
              Math.abs(p[1] - trail[i - 1][1]) > h / 2
            ) {
              g.moveTo(p[0], p[1]);
            } else {
              g.lineTo(p[0], p[1]);
            }
          });
          g.stroke();
        }
      }

      if (scopeRef.current) {
        const res = setupCanvas(scopeRef.current);
        if (res) {
          const { g, w, h } = res;
          const top = s.exp ? s.exp * 6 : 20;
          s.scope.forEach(([d, bad], i) => {
            const y = Math.min(1, d / top) * (h - 18);
            g.fillStyle = bad ? '#d92d35' : '#2f4bff';
            g.fillRect((i * w) / 400, h - y, Math.max(1, w / 400), bad ? y : 3);
          });
          g.fillStyle = '#566079';
          g.fillText(`${top.toFixed(1)} ms`, 6, 14);
        }
      }

      if (histRef.current) {
        const res = setupCanvas(histRef.current);
        if (res) {
          const { g, w, h } = res;
          if (s.exp && s.iv.length) {
            const bins = Array(48).fill(0);
            s.iv.forEach((d) => {
              bins[Math.min(47, Math.floor((d / s.exp) * 12))]++;
            });
            const maxBin = Math.max(...bins) || 1;
            g.fillStyle = '#2f4bff';
            bins.forEach((n, i) => {
              if (n) {
                g.fillRect(
                  (i * w) / 48,
                  h - Math.max(2, (n / maxBin) * (h - 8)),
                  Math.max(1, w / 48 - 2),
                  h
                );
              }
            });
            g.fillStyle = '#141a2e';
            g.fillRect(w / 4, 0, 1, h);
          }
        }
      }
    };

    const loop = () => {
      if (runningRef.current) {
        const s = stateRef.current;
        const sec = s.t0 ? (performance.now() - s.t0) / 1000 : 0;
        const dLimit = durRef.current;
        setTimeLeft(dLimit ? `${Math.max(0, dLimit - sec).toFixed(0)} s` : `${sec.toFixed(0)} s`);
        setStatus(
          !s.exp
            ? 'Detecting polling rate… keep moving fast.'
            : performance.now() - s.last > 200 || s.recent.length < 8
              ? 'Paused. Move faster to keep measuring.'
              : `Measuring at an expected ${Math.round(1000 / s.exp)} Hz.`
        );
        if (dLimit && sec >= dLimit) {
          toggleRef.current();
        } else if (++tick % 20 === 0) {
          syncRef.current();
        }
      }
      if (tick % 3 === 0 || runningRef.current) {
        draw();
      }
      if (!runningRef.current) tick++;
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      arena.removeEventListener(eventName, onRaw);
      arena.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const downloadCsv = () => {
    const s = stateRef.current;
    if (!s.iv.length) {
      setStatus('Run a test before downloading.');
      return;
    }
    const blob = new Blob(
      ['report,interval_ms\n' + s.iv.map((d, i) => `${i + 1},${d.toFixed(3)}`).join('\n')],
      { type: 'text/csv' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mouse-intervals.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const copySummary = async () => {
    const q = computeStats(stateRef.current);
    if (!q) {
      setStatus('Run a test before copying.');
      return;
    }
    try {
      await navigator.clipboard.writeText(
        `FixedAim mouse test: ${q.loss.toFixed(2)}% estimated drops, ${Math.round(q.hz)} Hz, ${q.jit.toFixed(2)} ms jitter, ${q.max.toFixed(1)} ms longest gap`
      );
      setStatus('Summary copied.');
    } catch {
      setStatus('Copy failed. Select the numbers and copy them by hand.');
    }
  };

  return (
    <div className="mpl-wrap">
      <style>{`
        .mpl-wrap {
          --mpl-ink: #141a2e;
          --mpl-mut: #566079;
          --mpl-line: #cfd5e3;
          --mpl-blue: #2f4bff;
          --mpl-red: #d92d35;
          --mpl-ok: #0b7d6e;
          max-width: 1040px;
          margin: 0 auto;
          padding: 24px 16px 64px;
          color: var(--mpl-ink);
          font: 16px/1.55 Barlow, system-ui, sans-serif;
        }
        .mpl-wrap * { box-sizing: border-box; }
        .mpl-wrap h1, .mpl-wrap h2, .mpl-v {
          font-family: 'Chakra Petch', system-ui, sans-serif;
          line-height: 1.15;
        }
        .mpl-wrap h1 {
          font-size: clamp(1.8rem, 5vw, 2.8rem);
          margin: 0 0 6px;
          color: var(--mpl-ink);
        }
        .mpl-wrap h2 {
          font-size: 1.25rem;
          margin: 36px 0 10px;
          color: var(--mpl-ink);
        }
        .mpl-wrap p { max-width: 70ch; }
        .mpl-wrap a { color: var(--mpl-blue); }
        .mpl-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          align-items: flex-end;
          margin: 16px 0;
        }
        .mpl-wrap label {
          font-size: 0.85rem;
          color: var(--mpl-mut);
          display: grid;
          gap: 3px;
        }
        .mpl-wrap select,
        .mpl-wrap input:not([type="checkbox"]),
        .mpl-wrap button {
          font: inherit;
          color: var(--mpl-ink);
          background: transparent;
          border: 1px solid var(--mpl-line);
          border-radius: 6px;
          padding: 7px 12px;
        }
        .mpl-wrap button { cursor: pointer; font-weight: 600; }
        .mpl-wrap button.mpl-go {
          background: var(--mpl-blue);
          border-color: var(--mpl-blue);
          color: #fff;
        }
        .mpl-wrap :focus-visible {
          outline: 3px solid var(--mpl-blue);
          outline-offset: 2px;
        }
        .mpl-wrap canvas {
          display: block;
          width: 100%;
          background: transparent;
          border: 1px solid var(--mpl-line);
          border-radius: 8px;
        }
        .mpl-arena { height: 340px; cursor: crosshair; touch-action: none; }
        .mpl-scope { height: 170px; }
        .mpl-hist { height: 150px; }
        .mpl-status { font-weight: 600; min-height: 1.6em; margin: 8px 0; }
        .mpl-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1px;
          background: var(--mpl-line);
          border: 1px solid var(--mpl-line);
          border-radius: 8px;
          overflow: hidden;
          margin: 14px 0;
        }
        .mpl-stats div {
          background: #ffffff;
          padding: 10px 14px;
          color: var(--mpl-mut);
          font-size: 0.85rem;
        }
        .mpl-v {
          display: block;
          color: var(--mpl-ink);
          font-size: 1.6rem;
          font-variant-numeric: tabular-nums;
        }
        .mpl-verdict {
          border-left: 6px solid var(--mpl-line);
          background: transparent;
          padding: 12px 16px;
        }
        .mpl-scroll { overflow: auto; max-height: 260px; }
        .mpl-wrap table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.92rem;
          white-space: nowrap;
        }
        .mpl-wrap th, .mpl-wrap td {
          text-align: left;
          padding: 6px 10px;
          border-bottom: 1px solid var(--mpl-line);
        }
        .mpl-wrap details {
          border-bottom: 1px solid var(--mpl-line);
          padding: 10px 0;
        }
        .mpl-wrap summary { cursor: pointer; font-weight: 600; }
      `}</style>

      <h1>Wireless Mouse Packet Drop Detector</h1>
      <p>
        Press <b>Start test</b>, then move your mouse in fast, continuous circles inside the box.
        Gaps in your mouse’s reports show up as red spikes.
      </p>

      <div className="mpl-bar">
        <label>
          Polling rate
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))}>
            <option value={0}>Auto detect</option>
            {RATES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
        <label>
          Duration
          <select value={dur} onChange={(e) => setDur(Number(e.target.value))}>
            <option value={10}>10 seconds</option>
            <option value={30}>30 seconds</option>
            <option value={60}>60 seconds</option>
            <option value={0}>Until I stop</option>
          </select>
        </label>
        <label>
          Flag gaps longer than
          <select value={sens} onChange={(e) => setSens(Number(e.target.value))}>
            <option value={1.6}>1.6× (strict)</option>
            <option value={2.2}>2.2× (normal)</option>
            <option value={3.5}>3.5× (lenient)</option>
          </select>
        </label>
        <label>
          Run label
          <input
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="e.g. dongle 30 cm"
            maxLength={40}
          />
        </label>
        <button type="button" className="mpl-go" onClick={toggleTest}>
          {running ? 'Stop test' : 'Start test'}
        </button>
        <button type="button" onClick={resetTest}>
          Reset
        </button>
        <button type="button" onClick={lockCursor}>
          Lock cursor
        </button>
        <label>
          <span>
            <input
              type="checkbox"
              checked={beepOn}
              onChange={(e) => setBeepOn(e.target.checked)}
            />{' '}
            Beep on drop
          </span>
        </label>
      </div>

      <canvas ref={arenaRef} className="mpl-arena" aria-label="Mouse movement test area" />
      <div className="mpl-status" role="status">
        {status}
      </div>

      <h2>Report interval, live (ms)</h2>
      <canvas ref={scopeRef} className="mpl-scope" />

      <div className="mpl-stats">
        <div>
          Estimated drop rate
          <span className="mpl-v">{stats ? `${stats.loss.toFixed(2)}%` : '–'}</span>
        </div>
        <div>
          Missed reports
          <span className="mpl-v">{miss}</span>
        </div>
        <div>
          Stutter events
          <span className="mpl-v">{dropCount}</span>
        </div>
        <div>
          Measured rate (Hz)
          <span className="mpl-v">{stats ? Math.round(stats.hz) : '–'}</span>
        </div>
        <div>
          Jitter (ms)
          <span className="mpl-v">{stats ? stats.jit.toFixed(2) : '–'}</span>
        </div>
        <div>
          99th percentile (ms)
          <span className="mpl-v">{stats ? stats.p99.toFixed(2) : '–'}</span>
        </div>
        <div>
          Longest gap (ms)
          <span className="mpl-v">{stats ? stats.max.toFixed(2) : '–'}</span>
        </div>
        <div>
          Reports analyzed
          <span className="mpl-v">{stats ? stats.n : 0}</span>
        </div>
        <div>
          Time left
          <span className="mpl-v">{timeLeft}</span>
        </div>
      </div>

      <div
        className="mpl-verdict"
        style={verdict.color ? { borderLeftColor: verdict.color } : undefined}
      >
        {verdict.title ? (
          <>
            <b>{verdict.title}</b> {verdict.text}
          </>
        ) : (
          verdict.text
        )}
      </div>

      <h2>Interval spread</h2>
      <canvas ref={histRef} className="mpl-hist" />
      <p>
        Bars run from 0 to 4× the expected interval. A healthy mouse makes one tall cluster at 1×
        (the marked line).
      </p>

      <h2>Drop log</h2>
      <div className="mpl-scroll">
        <table>
          <thead>
            <tr>
              <th>Time (s)</th>
              <th>Gap (ms)</th>
              <th>Reports missed</th>
            </tr>
          </thead>
          <tbody>
            {dropLog.map((d, idx) => (
              <tr key={`${d.sec}-${idx}`}>
                <td>{d.sec}</td>
                <td>{d.gap}</td>
                <td>{d.missed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mpl-bar">
        <button type="button" onClick={downloadCsv}>
          Download CSV
        </button>
        <button type="button" onClick={copySummary}>
          Copy summary
        </button>
      </div>

      <h2>Compare runs</h2>
      <p>
        Label each run (distance, USB port, battery level), then compare. Runs are saved only in
        this browser.
      </p>
      <div className="mpl-scroll">
        <table>
          <thead>
            <tr>
              <th>Label</th>
              <th>Drop rate</th>
              <th>Rate (Hz)</th>
              <th>Jitter</th>
              <th>Longest gap</th>
            </tr>
          </thead>
          <tbody>
            {runs.map((r, i) => (
              <tr key={`${r[0]}-${i}`}>
                <td>{r[0]}</td>
                <td>{r[1]}</td>
                <td>{r[2]}</td>
                <td>{r[3]}</td>
                <td>{r[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mpl-bar">
        <button type="button" onClick={() => persistRuns([])}>
          Clear saved runs
        </button>
      </div>

      <h2>Fix a stuttering wireless mouse</h2>
      <ul>
        <li>Plug the receiver into a front port or extension cable, within about 30 cm of the mouse.</li>
        <li>Keep it away from USB 3.0 devices and Wi-Fi routers, which can interfere at 2.4 GHz.</li>
        <li>Charge the mouse, and use the 2.4 GHz receiver instead of Bluetooth for gaming.</li>
        <li>Update mouse and receiver firmware, and turn off battery saver modes.</li>
        <li>Try a lower polling rate, and close heavy background apps.</li>
      </ul>

      <h2>Questions</h2>
      <details>
        <summary>Does this read real radio packets?</summary>
        <p>
          No. A browser can’t see the wireless link. This test times the mouse reports that reach
          the page and estimates how many are missing. CPU load, USB problems or the browser can
          cause gaps too.
        </p>
      </details>
      <details>
        <summary>How do I confirm a wireless problem?</summary>
        <p>
          Run the same test with a cable or with the receiver very close. If the gaps disappear,
          the wireless link is the likely cause.
        </p>
      </details>
      <details>
        <summary>Which browser works best?</summary>
        <p>
          Desktop Chrome or Edge over HTTPS. Other browsers may round timestamps or group reports,
          especially at 2000 Hz and above.
        </p>
      </details>

      <article>
        <h2>Wireless mouse packet loss test: why your cursor stutters</h2>
        <p>
          You line up a shot, flick to the target, and the cursor hesitates for a split second. If
          that sounds familiar, your wireless mouse may be skipping reports. This free online
          mouse packet loss test helps you check for it in your browser, with nothing to download
          or install.
        </p>
        <p>
          People describe the problem in different ways: mouse stuttering, cursor lag, a skipping
          pointer, random freezes or a wireless mouse that feels “floaty” in games. They can have
          different causes, so it helps to measure before you buy a new mouse.
        </p>

        <h2>What is packet drop on a wireless mouse?</h2>
        <p>
          A wireless mouse sends small bundles of movement data to its receiver many times every
          second. When some of that data arrives late or not at all, players often call it packet
          drop or packet loss. On screen it can look like a tiny jump or pause.
        </p>
        <p>
          Our mouse packet drop detector watches the time between the reports your browser
          receives. A gap much longer than normal is flagged as a likely missed report.
        </p>

        <h2>How to test your wireless mouse for stutter</h2>
        <ol>
          <li>Open this page in Chrome or Edge on a desktop or laptop.</li>
          <li>Leave the polling rate on auto detect, or choose the rate set in your mouse software.</li>
          <li>Press Start test and draw quick, smooth circles for the full duration.</li>
          <li>Read your drop rate, jitter and longest gap, then save the run with a label.</li>
          <li>Change one thing, such as the receiver position, and test again.</li>
        </ol>

        <h2>Mouse polling rate test: 125Hz to 8000Hz</h2>
        <p>
          Polling rate is how often a mouse reports to your PC. At 125Hz that is every 8 ms. At
          1000Hz it is every 1 ms, and at 8000Hz it is every 0.125 ms. This page also works as a
          mouse Hz checker, showing the typical rate it measured while you moved.
        </p>
        <p>
          A higher number is not automatically better. 4K and 8K polling rates use more CPU and
          battery, and a browser may not capture every report. If your game stutters at a high
          setting, try 1000Hz and compare.
        </p>

        <h2>Why does my wireless mouse lag or stutter?</h2>
        <ul>
          <li>
            <b>Weak 2.4GHz signal:</b> a receiver behind a metal PC case or far from the mouse is
            a common suspect.
          </li>
          <li>
            <b>Interference:</b> USB 3.0 drives, Wi-Fi routers and other wireless gear can disturb
            the connection.
          </li>
          <li>
            <b>Low battery:</b> some mice behave differently when power runs low.
          </li>
          <li>
            <b>Bluetooth mode:</b> it usually has a lower report rate than a dedicated gaming
            dongle.
          </li>
          <li>
            <b>Your PC or surface:</b> heavy CPU load, USB power saving, a dirty sensor or a
            glossy desk can feel just like signal loss.
          </li>
        </ul>

        <h2>Gaming mouse test for FPS and aim training</h2>
        <p>
          In fast games such as Valorant, Counter-Strike 2, Apex Legends and Fortnite, a short
          freeze can spoil a flick or break your tracking. Running a quick gaming mouse stability
          test before ranked matches or an aim training session tells you whether something looks
          off.
        </p>

        <h2>Wireless mouse vs wired mouse: how to compare fairly</h2>
        <p>
          Use the same PC, browser, polling rate and test length. Run the test two or three times
          in each mode, because a single result can be misleading. If wired mode is clean and
          wireless mode shows repeated spikes, look at the receiver, battery and nearby
          interference first.
        </p>

        <h2>More questions about mouse packet loss</h2>
        <details>
          <summary>Is this mouse stutter test free?</summary>
          <p>Yes. It runs in your browser and needs no account or download.</p>
        </details>
        <details>
          <summary>What is a good packet loss result?</summary>
          <p>
            Lower is better. As a rough guide, this tool calls under 0.5% excellent and under 2%
            good. These are not industry standards.
          </p>
        </details>
        <details>
          <summary>Can I test a Logitech, Razer or other brand mouse?</summary>
          <p>Yes. The test reads standard mouse input, so brand does not matter.</p>
        </details>
        <details>
          <summary>Does it work on a phone?</summary>
          <p>No. It is designed for a mouse on a desktop or laptop.</p>
        </details>
        <details>
          <summary>Can it check mouse double clicking?</summary>
          <p>
            No. This page only measures movement report timing. To check switch chatter and double
            clicks, use our <Link href={localeHref('/double-click')}>Double Click Test</Link>.
          </p>
        </details>
      </article>

      <section style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid var(--mpl-line)' }}>
        <h2 style={{ marginTop: 0 }}>Related Tools &amp; Diagnostics</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <Link href={localeHref('/keyboard-packet-loss')}>Keyboard Packet Loss Test</Link>
          <Link href={localeHref('/double-click')}>Double Click Test</Link>
          <Link href={localeHref('/scroll-test')}>Scroll Wheel Test</Link>
          <Link href={localeHref('/mouse-accuracy')}>Mouse Accuracy Test</Link>
          <Link href={localeHref('/mouse-sensitivity')}>Mouse Sensitivity Converter</Link>
          <Link href={localeHref('/edpi-calculator')}>eDPI Calculator</Link>
          <Link href={localeHref('/aim-trainer')}>2D Aim Trainer</Link>
          <Link href={localeHref('/hz-test')}>Monitor Hz Test</Link>
          <Link href={localeHref('/mouse')}>All Mouse Tools</Link>
        </div>
      </section>
    </div>
  );
}
