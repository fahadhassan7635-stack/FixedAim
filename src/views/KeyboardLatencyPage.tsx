"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePageI18n } from '../lib/page-i18n';
import pageDict from '../locales/pages/KeyboardLatencyPage.json';
import { useLang } from '../contexts/LanguageContext';

type TestMode = 'reaction' | 'hold' | 'tap' | 'chatter' | 'rollover' | 'repeat';

interface TestMeta {
  name: string;
  help: string;
}

const TESTS: Record<TestMode, TestMeta> = {
  reaction: {
    name: 'Reaction time',
    help: 'Press Space or Enter, or click the box, to start. Wait for green, then press any key as fast as you can.',
  },
  hold: {
    name: 'Hold time',
    help: 'Press and release keys at your normal typing speed. Each press records how long the key stayed down.',
  },
  tap: {
    name: 'Tap speed',
    help: 'Press any key to begin, then tap as fast as you can until time runs out.',
  },
  chatter: {
    name: 'Chatter check',
    help: 'Tap one key about 30 times, firmly and slowly. Double registers under the threshold suggest a worn switch.',
  },
  rollover: {
    name: 'Rollover',
    help: 'Hold as many keys as you can at once. The page records the most it ever saw together.',
  },
  repeat: {
    name: 'Repeat rate',
    help: 'Press and hold one key for a few seconds. The page measures the delay before repeating and the repeat speed.',
  },
};

const ORDER: TestMode[] = ['reaction', 'hold', 'tap', 'chatter', 'rollover', 'repeat'];

const KB_ROWS = [
  'Escape,F1,F2,F3,F4,F5,F6,F7,F8,F9,F10,F11,F12',
  'Backquote,Digit1,Digit2,Digit3,Digit4,Digit5,Digit6,Digit7,Digit8,Digit9,Digit0,Minus,Equal,Backspace:2',
  'Tab:1.5,KeyQ,KeyW,KeyE,KeyR,KeyT,KeyY,KeyU,KeyI,KeyO,KeyP,BracketLeft,BracketRight,Backslash:1.5',
  'CapsLock:1.8,KeyA,KeyS,KeyD,KeyF,KeyG,KeyH,KeyJ,KeyK,KeyL,Semicolon,Quote,Enter:2.2',
  'ShiftLeft:2.3,KeyZ,KeyX,KeyC,KeyV,KeyB,KeyN,KeyM,Comma,Period,Slash,ShiftRight:2.7',
  'ControlLeft:1.4,MetaLeft:1.4,AltLeft:1.4,Space:6,AltRight:1.4,MetaRight:1.4,ContextMenu:1.4,ControlRight:1.4',
];

const KEY_LABELS: Record<string, string> = {
  Escape: 'Esc',
  Backquote: '`',
  Minus: '-',
  Equal: '=',
  Backspace: 'Back',
  BracketLeft: '[',
  BracketRight: ']',
  Backslash: '\\',
  CapsLock: 'Caps',
  Semicolon: ';',
  Quote: "'",
  Comma: ',',
  Period: '.',
  Slash: '/',
  ShiftLeft: 'Shift',
  ShiftRight: 'Shift',
  ControlLeft: 'Ctrl',
  ControlRight: 'Ctrl',
  MetaLeft: 'Win',
  MetaRight: 'Win',
  AltLeft: 'Alt',
  AltRight: 'Alt',
  ContextMenu: 'Menu',
  Space: '',
};

interface SavedRun {
  d: string;
  t: string;
  n: number;
  a: string;
  b: string;
  m: string;
}

function calcStats(arr: number[]) {
  if (!arr.length) return null;
  const s = arr.slice().sort((x, y) => x - y);
  const n = s.length;
  const sum = s.reduce((p, c) => p + c, 0);
  const avg = sum / n;
  const sd = Math.sqrt(s.reduce((p, c) => p + (c - avg) * (c - avg), 0) / n);
  return {
    n,
    avg,
    med: n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2,
    min: s[0],
    max: s[n - 1],
    sd,
    p95: s[Math.min(n - 1, Math.floor(n * 0.95))],
  };
}

function fmt(v: number | null | undefined, d = 1): string {
  return v == null || !Number.isFinite(v) ? '--' : v.toFixed(d);
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is a good keyboard latency for gaming?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For competitive gaming, a total latency of 1ms to 5ms is ideal. High-end mechanical and Hall Effect (magnetic) gaming keyboards with a 1000Hz to 8000Hz polling rate easily achieve this range. Anything under 10ms feels virtually instantaneous to most users.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does an online keyboard latency test work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Browser-based keyboard testers use JavaScript keydown and keyup event listeners with high-resolution timers (performance.now()) to measure intervals between key presses and release times. Browser-level tests measure OS-to-browser timing and hold duration; true end-to-end hardware latency requires external physical measurement tools.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does a mechanical keyboard have lower latency than a membrane keyboard?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, in most cases. Mechanical and optical/magnetic switches actuate faster and use higher polling rates (1000Hz+), whereas standard office membrane keyboards are usually capped at a 125Hz polling rate (8ms minimum delay) and have slower debounce algorithms.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why is my wireless keyboard lagging?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Wireless lag is usually caused by using Bluetooth instead of a 2.4GHz USB dongle, signal interference from nearby routers or USB 3.0 ports, or a low battery triggering power-saving mode. Moving the USB receiver closer to your keyboard with an extension cable often fixes the issue.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is keyboard polling rate (Hz) vs. scan rate?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Polling rate is how often your computer asks the keyboard for new data (1000Hz means every 1ms). Scan rate is how often the keyboard's internal microcontroller checks its switch matrix for a key press. Both need to be fast for minimal input delay.",
      },
    },
    {
      '@type': 'Question',
      name: 'What is debounce time on a keyboard?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Debounce time is a built-in safety delay (usually 1ms to 10ms) that prevents a single physical key press from registering multiple times due to microscopic metal contact bounce. Lowering it reduces input latency, though setting it too low on older switches may cause double-clicking.',
      },
    },
  ],
};

export default function KeyboardLatencyPage() {
  const { tr } = usePageI18n(pageDict);
  const { localeHref } = useLang();

  const [mode, setMode] = useState<TestMode>('reaction');
  const [samples, setSamples] = useState<number[]>([]);
  const [arenaCls, setArenaCls] = useState<string>('');
  const [bigVal, setBigVal] = useState<string>('--');
  const [bigUnit, setBigUnit] = useState<string>('ms');
  const [msg, setMsg] = useState<string>(TESTS.reaction.help);
  const [chips, setChips] = useState<string[]>([]);
  const [downKeys, setDownKeys] = useState<Record<string, boolean>>({});
  const [usedKeys, setUsedKeys] = useState<Record<string, { n: number; s: number }>>({});
  const [history, setHistory] = useState<SavedRun[]>([]);
  const [saveLabel, setSaveLabel] = useState<string>('Save run');
  const [copyLabel, setCopyLabel] = useState<string>('Copy results');

  // Options
  const [rKey, setRKey] = useState<string>('any');
  const [tapDur, setTapDur] = useState<number>(10);
  const [chatThresh, setChatThresh] = useState<number>(15);

  // Mutable engine refs for zero-lag event handling
  const stateRef = useRef<{
    state: string;
    t?: ReturnType<typeof setTimeout>;
    end?: ReturnType<typeof setTimeout>;
    tick?: ReturnType<typeof setInterval>;
    go?: number;
    n?: number;
    last?: number | null;
    start?: number;
    key?: string;
    first?: number;
    prev?: number | null;
    maxRoll?: number;
    kps?: number;
    ch?: number;
    rate?: number | null;
    delay?: number | null;
  }>({ state: 'idle' });
  const downTimeRef = useRef<Record<string, number>>({});
  const samplesRef = useRef<number[]>([]);
  const modeRef = useRef<TestMode>(mode);
  const optRef = useRef({ rKey, tapDur, chatThresh });
  const histCanvasRef = useRef<HTMLCanvasElement>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  modeRef.current = mode;
  optRef.current = { rKey, tapDur, chatThresh };

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('fa_kl') || '[]');
      if (Array.isArray(saved)) setHistory(saved);
    } catch {
      // ignore
    }
  }, []);

  const drawHist = useCallback((arr: number[]) => {
    const c = histCanvasRef.current;
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth;
    const h = c.clientHeight;
    if (!w || !h) return;
    c.width = w * dpr;
    c.height = h * dpr;
    const x = c.getContext('2d');
    if (!x) return;
    x.scale(dpr, dpr);
    x.clearRect(0, 0, w, h);

    const cs = rootRef.current ? getComputedStyle(rootRef.current) : getComputedStyle(document.documentElement);
    const acc = cs.getPropertyValue('--kl-acc').trim() || '#ffb547';
    const mut = cs.getPropertyValue('--kl-mut').trim() || '#93a3bb';
    const line = cs.getPropertyValue('--kl-line').trim() || '#2b3d58';

    x.strokeStyle = line;
    x.beginPath();
    x.moveTo(0, h - 16.5);
    x.lineTo(w, h - 16.5);
    x.stroke();

    if (arr.length < 2) {
      x.fillStyle = mut;
      x.font = '13px sans-serif';
      x.fillText(tr('Histogram appears after 2 samples'), 8, h / 2);
      return;
    }

    const st = calcStats(arr)!;
    const bins = Math.min(20, Math.max(5, Math.ceil(Math.sqrt(arr.length))));
    const span = st.max - st.min || 1;
    const cnt = new Array(bins).fill(0);
    arr.forEach((v) => {
      cnt[Math.min(bins - 1, Math.floor(((v - st.min) / span) * bins))]++;
    });
    const mx = Math.max(...cnt);
    const bw = w / bins;
    x.fillStyle = acc;
    cnt.forEach((n, i) => {
      const bh = ((h - 30) * n) / mx;
      x.fillRect(i * bw + 2, h - 16 - bh, bw - 4, bh);
    });
    x.fillStyle = mut;
    x.font = '11px sans-serif';
    x.fillText(fmt(st.min, 0), 2, h - 3);
    const t = fmt(st.max, 0);
    x.fillText(t, w - x.measureText(t).width - 2, h - 3);
  }, [tr]);

  useEffect(() => {
    drawHist(samples);
  }, [samples, drawHist]);

  useEffect(() => {
    const onResize = () => drawHist(samplesRef.current);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [drawHist]);

  const resetTest = useCallback((targetMode?: TestMode) => {
    const m = targetMode ?? modeRef.current;
    clearTimeout(stateRef.current.t);
    clearTimeout(stateRef.current.end);
    clearInterval(stateRef.current.tick);
    stateRef.current = { state: 'idle' };
    samplesRef.current = [];
    setSamples([]);
    setChips([]);
    setArenaCls('');
    setBigVal('--');
    setBigUnit(m === 'rollover' ? 'keys' : m === 'tap' ? 'keys/s' : 'ms');
    setMsg(TESTS[m].help);
  }, []);

  const switchMode = (m: TestMode) => {
    setMode(m);
    modeRef.current = m;
    resetTest(m);
  };

  const startReaction = useCallback(() => {
    clearTimeout(stateRef.current.t);
    stateRef.current.state = 'wait';
    setArenaCls('wait');
    setBigVal('Wait');
    setBigUnit('');
    setMsg('Press a key when the box turns green.');
    stateRef.current.t = setTimeout(() => {
      setArenaCls('go');
      setBigVal('Go!');
      setBigUnit('');
      setMsg('Press now!');
      requestAnimationFrame(() => {
        stateRef.current.go = performance.now();
        stateRef.current.state = 'go';
      });
    }, 1000 + Math.random() * 3000);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const c = e.code;
      if (!downTimeRef.current[c]) {
        downTimeRef.current[c] = e.timeStamp;
      }
      setDownKeys((prev) => (prev[c] ? prev : { ...prev, [c]: true }));

      const target = e.target as HTMLElement | null;
      if (target && target.tagName !== 'SELECT') {
        if (
          ['Space', 'ArrowUp', 'ArrowDown', 'Tab', 'Backspace'].includes(c) &&
          (target === document.body || target === arenaRef.current)
        ) {
          e.preventDefault();
        }
      }

      const m = modeRef.current;
      const S = stateRef.current;

      if (m === 'reaction') {
        const ok = optRef.current.rKey === 'any' || c === optRef.current.rKey;
        if (S.state === 'idle' || S.state === 'done') {
          if (c === 'Space' || c === 'Enter') startReaction();
          return;
        }
        if (!ok) return;
        if (S.state === 'wait') {
          clearTimeout(S.t);
          S.state = 'done';
          setArenaCls('');
          setBigVal('Too early');
          setBigUnit('');
          setMsg('False start. Press Space or Enter to try again.');
          return;
        }
        if (S.state === 'go' && S.go != null) {
          const v = e.timeStamp - S.go;
          S.state = 'done';
          const next = [...samplesRef.current, v];
          samplesRef.current = next;
          setSamples(next);
          setArenaCls('');
          setBigVal(fmt(v, 0));
          setBigUnit('ms');
          setMsg('Press Space or Enter to go again.');
        }
      } else if (m === 'tap') {
        if (e.repeat) return;
        const t = e.timeStamp;
        if (S.state === 'idle' || S.state === 'done') {
          samplesRef.current = [];
          setSamples([]);
          const dur = optRef.current.tapDur;
          S.state = 'run';
          S.n = 0;
          S.last = null;
          S.start = t;
          S.key = c;
          S.kps = undefined;
          S.end = setTimeout(() => {
            clearInterval(S.tick);
            S.state = 'done';
            const kps = (S.n || 0) / dur;
            S.kps = kps;
            setArenaCls('');
            setBigVal(fmt(kps, 1));
            setBigUnit('keys/s');
            setMsg(`Done: ${S.n || 0} presses. Press any key to retry.`);
          }, dur * 1000);
          S.tick = setInterval(() => {
            const left = Math.max(0, dur - (performance.now() - (S.start || 0)) / 1000);
            setMsg(`${fmt(left, 1)} s left`);
          }, 100);
          setArenaCls('run');
        }
        if (S.state !== 'run') return;
        S.n = (S.n || 0) + 1;
        if (S.last != null) {
          const next = [...samplesRef.current, t - S.last];
          samplesRef.current = next;
          setSamples(next);
        }
        S.last = t;
        setBigVal(String(S.n));
        setBigUnit('keys');
      } else if (m === 'chatter') {
        if (e.repeat) return;
        const t = e.timeStamp;
        if (S.last != null && S.key === c) {
          const gap = t - S.last;
          const next = [...samplesRef.current, gap];
          samplesRef.current = next;
          setSamples(next);
          if (gap < optRef.current.chatThresh) {
            S.ch = (S.ch || 0) + 1;
            setChips((prev) => [...prev, `${fmt(gap)} ms`]);
          }
        }
        S.last = t;
        S.key = c;
        S.n = (S.n || 0) + 1;
        S.state = 'run';
        S.ch = S.ch || 0;
        setArenaCls('run');
        setBigVal(String(S.n));
        setBigUnit('presses');
        setMsg(`${S.ch} chatter event${S.ch === 1 ? '' : 's'} under ${optRef.current.chatThresh} ms`);
      } else if (m === 'repeat') {
        const t = e.timeStamp;
        if (!e.repeat) {
          S.first = t;
          S.prev = null;
          S.key = c;
          S.state = 'run';
          S.delay = null;
          S.rate = null;
          samplesRef.current = [];
          setSamples([]);
          setArenaCls('run');
          return;
        }
        if (c !== S.key) return;
        if (S.prev == null) {
          S.delay = t - (S.first || t);
        } else {
          const next = [...samplesRef.current, t - S.prev];
          samplesRef.current = next;
          setSamples(next);
        }
        S.prev = t;
        const st = calcStats(samplesRef.current);
        S.rate = st ? st.avg : null;
        setBigVal(S.rate ? fmt(S.rate, 1) : '...');
        setBigUnit('ms');
        setMsg(`Initial delay: ${fmt(S.delay, 0)} ms. Release to stop.`);
      } else if (m === 'rollover') {
        const keys = Object.keys(downTimeRef.current);
        if (!S.maxRoll || keys.length > S.maxRoll) {
          S.maxRoll = keys.length;
          samplesRef.current = [keys.length];
          setSamples([keys.length]);
          setChips(keys.map((k) => k.replace('Key', '').replace('Digit', '')));
        }
        setArenaCls('run');
        setBigVal(String(keys.length));
        setBigUnit('keys');
        setMsg(`Most at once: ${S.maxRoll || 0}`);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const c = e.code;
      const t0 = downTimeRef.current[c];
      delete downTimeRef.current[c];
      setDownKeys((prev) => {
        if (!prev[c]) return prev;
        const copy = { ...prev };
        delete copy[c];
        return copy;
      });

      if (t0 != null) {
        const h = e.timeStamp - t0;
        setUsedKeys((prev) => {
          const cur = prev[c] || { n: 0, s: 0 };
          return { ...prev, [c]: { n: cur.n + 1, s: cur.s + h } };
        });
        if (modeRef.current === 'hold') {
          const next = [...samplesRef.current, h];
          samplesRef.current = next;
          setSamples(next);
          setArenaCls('run');
          setBigVal(fmt(h, 0));
          setBigUnit('ms');
          setMsg(`${c} held for ${fmt(h, 1)} ms`);
        }
      }

      if (modeRef.current === 'rollover') {
        const keys = Object.keys(downTimeRef.current);
        setBigVal(String(keys.length));
        setBigUnit('keys');
        setMsg(`Most at once: ${stateRef.current.maxRoll || 0}`);
      }
    };

    const onBlur = () => {
      downTimeRef.current = {};
      setDownKeys({});
    };

    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('keyup', onKeyUp, true);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('keyup', onKeyUp, true);
      window.removeEventListener('blur', onBlur);
      clearTimeout(stateRef.current.t);
      clearTimeout(stateRef.current.end);
      clearInterval(stateRef.current.tick);
    };
  }, [startReaction]);

  const st = useMemo(() => calcStats(samples), [samples]);
  const unit = mode === 'rollover' ? '' : ' ms';

  const gradeText = useMemo(() => {
    if (!st) return '';
    if (mode === 'reaction') {
      return st.avg < 190
        ? tr('Elite reflexes')
        : st.avg < 230
        ? tr('Fast')
        : st.avg < 280
        ? tr('Average')
        : tr('Room to improve');
    }
    if (mode === 'hold') {
      return tr('Typical hold times run 60 to 130 ms. Large jitter can mean uneven switches or release timing.');
    }
    if (mode === 'tap') {
      const kps = stateRef.current.kps;
      if (!kps) return '';
      return kps >= 8 ? tr('Very fast tapping') : kps >= 5 ? tr('Solid tapping') : tr('Relaxed tapping');
    }
    if (mode === 'chatter') {
      const ch = stateRef.current.ch || 0;
      return ch
        ? `${ch} ${tr('suspect double registers found. Try another key to compare.')}`
        : tr('No chatter found. Your switch looks clean.');
    }
    if (mode === 'rollover') {
      return st.max >= 10
        ? tr('Full N-key rollover')
        : st.max >= 6
        ? tr('6-key rollover (typical USB)')
        : tr('Limited rollover. Some combos may ghost.');
    }
    if (mode === 'repeat') {
      const rate = stateRef.current.rate;
      return rate ? `${tr('Repeat speed:')} ${fmt(1000 / rate, 1)} keys/s` : '';
    }
    return '';
  }, [st, mode, tr]);

  const saveHistoryList = (list: SavedRun[]) => {
    setHistory(list);
    try {
      localStorage.setItem('fa_kl', JSON.stringify(list));
    } catch {
      // ignore
    }
  };

  const handleSave = () => {
    if (!st) {
      setSaveLabel('Nothing to save');
      setTimeout(() => setSaveLabel('Save run'), 1200);
      return;
    }
    const next = [
      ...history,
      {
        d: new Date().toLocaleString(),
        t: TESTS[mode].name,
        n: st.n,
        a: fmt(st.avg) + unit,
        b: fmt(st.min) + unit,
        m: fmt(st.med) + unit,
      },
    ];
    saveHistoryList(next);
    setSaveLabel('Saved');
    setTimeout(() => setSaveLabel('Save run'), 1200);
  };

  const handleCopy = () => {
    if (!st) {
      setCopyLabel('Nothing to copy');
      setTimeout(() => setCopyLabel('Copy results'), 1200);
      return;
    }
    const text = `Fixed Aim keyboard test - ${TESTS[mode].name}: avg ${fmt(st.avg)}, median ${fmt(st.med)}, best ${fmt(st.min)}, jitter ${fmt(st.sd)} (${st.n} samples)`;
    try {
      navigator.clipboard.writeText(text).then(
        () => {
          setCopyLabel('Copied');
          setTimeout(() => setCopyLabel('Copy results'), 1200);
        },
        () => {
          setCopyLabel('Copy blocked');
          setTimeout(() => setCopyLabel('Copy results'), 1200);
        }
      );
    } catch {
      setCopyLabel('Copy blocked');
      setTimeout(() => setCopyLabel('Copy results'), 1200);
    }
  };

  const handleCsv = () => {
    if (!history.length) return;
    const csv =
      'Date,Test,Samples,Average,Best,Median\n' +
      history.map((r) => [`"${r.d}"`, r.t, r.n, r.a, r.b, r.m].join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'keyboard-latency.csv';
    a.click();
  };

  return (
    <div className="fa-kl-root" ref={rootRef}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <style>{`
        .fa-kl-root {
          --kl-bg: #eef2f7;
          --kl-panel: #ffffff;
          --kl-panel2: #e6ecf5;
          --kl-line: #c5d0e0;
          --kl-tx: #13202f;
          --kl-mut: #566883;
          --kl-acc: #b86a00;
          --kl-good: #12815a;
          --kl-bad: #c63636;
          color: var(--kl-tx);
          font-family: "Segoe UI", system-ui, -apple-system, Roboto, sans-serif;
          line-height: 1.5;
        }
        html.dark .fa-kl-root,
        [data-theme="dark"] .fa-kl-root {
          --kl-bg: #0f1722;
          --kl-panel: #172334;
          --kl-panel2: #1d2c42;
          --kl-line: #2b3d58;
          --kl-tx: #e8edf5;
          --kl-mut: #93a3bb;
          --kl-acc: #ffb547;
          --kl-good: #5fd3a0;
          --kl-bad: #ff6b6b;
        }
        .fa-kl-wrap { max-width: 1100px; margin: 0 auto; padding: 20px 16px 60px; }
        .fa-kl-crumb { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--kl-mut); margin-bottom: 12px; flex-wrap: wrap; }
        .fa-kl-crumb a { color: var(--kl-acc); text-decoration: none; font-weight: 600; }
        .fa-kl-crumb a:hover { text-decoration: underline; }
        .fa-kl-root h1 { font: 700 clamp(24px,4.4vw,36px)/1.15 "Bahnschrift", "Segoe UI", system-ui, sans-serif; margin: 0 0 8px; letter-spacing: -0.5px; }
        .fa-kl-lead { margin: 0 0 18px; color: var(--kl-mut); max-width: 72ch; }
        .fa-kl-root button, .fa-kl-root select { font: inherit; color: var(--kl-tx); background: var(--kl-panel2); border: 1px solid var(--kl-line); border-radius: 8px; padding: 7px 13px; cursor: pointer; }
        .fa-kl-root button:hover { border-color: var(--kl-acc); }
        .fa-kl-root button.pri { background: var(--kl-acc); color: #1a1200; border-color: var(--kl-acc); font-weight: 600; }
        .fa-kl-tabs { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
        .fa-kl-tabs button[aria-selected="true"] { background: var(--kl-acc); color: #1a1200; border-color: var(--kl-acc); font-weight: 600; }
        .fa-kl-grid { display: grid; grid-template-columns: minmax(0,1.5fr) minmax(0,1fr); gap: 14px; }
        @media (max-width: 820px) { .fa-kl-grid { grid-template-columns: 1fr; } }
        .fa-kl-card { background: var(--kl-panel); border: 1px solid var(--kl-line); border-radius: 10px; padding: 16px; }
        .fa-kl-card h2 { font-size: 16px; margin: 0 0 10px; font-weight: 700; }
        .fa-kl-arena { min-height: 300px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; border-radius: 10px; border: 2px dashed var(--kl-line); background: var(--kl-panel); cursor: pointer; padding: 20px; user-select: none; transition: background 0.08s; }
        .fa-kl-arena.wait { background: #5a2330; border-color: var(--kl-bad); color: #ffffff; }
        .fa-kl-arena.go { background: #16603f; border-color: var(--kl-good); color: #ffffff; }
        .fa-kl-arena.run { border-style: solid; border-color: var(--kl-acc); }
        .fa-kl-big { font: 700 clamp(48px,12vw,92px)/1 "Bahnschrift", "Segoe UI", system-ui, sans-serif; font-variant-numeric: tabular-nums; }
        .fa-kl-big small { font-size: 0.3em; color: var(--kl-mut); margin-left: 6px; }
        .fa-kl-arena.wait .fa-kl-big small, .fa-kl-arena.go .fa-kl-big small { color: #ffffff; }
        .fa-kl-msg { margin-top: 10px; color: var(--kl-mut); max-width: 44ch; }
        .fa-kl-arena.wait .fa-kl-msg, .fa-kl-arena.go .fa-kl-msg { color: #ffffff; }
        .fa-kl-opts { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 10px; color: var(--kl-mut); font-size: 14px; }
        .fa-kl-stats { display: grid; grid-template-columns: repeat(2,1fr); gap: 8px; }
        .fa-kl-stat { background: var(--kl-panel2); border-radius: 8px; padding: 8px 10px; }
        .fa-kl-stat span { display: block; font-size: 12px; color: var(--kl-mut); }
        .fa-kl-stat b { font: 600 20px "Bahnschrift", "Segoe UI", system-ui, sans-serif; font-variant-numeric: tabular-nums; }
        .fa-kl-grade { margin: 12px 0 4px; font-weight: 600; }
        .fa-kl-canvas { width: 100%; height: 150px; display: block; margin-top: 10px; }
        .fa-kl-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
        .fa-kl-kb { overflow-x: auto; padding-bottom: 6px; }
        .fa-kl-kbrow { display: flex; gap: 4px; margin-bottom: 4px; min-width: 760px; }
        .fa-kl-k { height: 38px; border: 1px solid var(--kl-line); border-radius: 6px; background: var(--kl-panel2); font-size: 11px; display: flex; align-items: center; justify-content: center; color: var(--kl-mut); transition: background 0.06s; }
        .fa-kl-k.dn { background: var(--kl-acc); color: #1a1200; border-color: var(--kl-acc); font-weight: 700; }
        .fa-kl-k.used { color: var(--kl-tx); border-color: var(--kl-mut); }
        .fa-kl-legend { color: var(--kl-mut); font-size: 13px; margin: 6px 0 0; }
        .fa-kl-root table { width: 100%; border-collapse: collapse; font-size: 14px; font-variant-numeric: tabular-nums; }
        .fa-kl-root th, .fa-kl-root td { text-align: left; padding: 6px 8px; border-bottom: 1px solid var(--kl-line); }
        .fa-kl-root th { color: var(--kl-mut); font-weight: 500; }
        .fa-kl-note { color: var(--kl-mut); font-size: 13px; margin-top: 14px; }
        .fa-kl-chips { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px; justify-content: center; min-height: 30px; }
        .fa-kl-chip { background: var(--kl-acc); color: #1a1200; border-radius: 6px; padding: 2px 8px; font-size: 13px; font-weight: 600; }
        .fa-kl-sec { margin-top: 14px; }
        .fa-kl-seo { max-width: 780px; margin: 44px auto 0; }
        .fa-kl-seo h2 { font: 700 24px/1.25 "Bahnschrift", "Segoe UI", system-ui, sans-serif; margin: 34px 0 10px; }
        .fa-kl-seo h3 { font-size: 18px; margin: 22px 0 6px; font-weight: 700; }
        .fa-kl-seo p, .fa-kl-seo li { line-height: 1.7; }
        .fa-kl-seo li { margin-bottom: 8px; }
        .fa-kl-seo ul, .fa-kl-seo ol { padding-left: 22px; }
        .fa-kl-seo p { margin: 0 0 12px; }
      `}</style>

      <div className="fa-kl-wrap">
        <nav className="fa-kl-crumb" aria-label="Breadcrumb">
          <Link href={localeHref('/')}>{tr('Home')}</Link>
          <span>/</span>
          <Link href={localeHref('/keyboard')}>{tr('Keyboard')}</Link>
          <span>/</span>
          <span>{tr('Keyboard Latency Test')}</span>
        </nav>

        <h1>{tr('Keyboard Latency Test – Check Input Lag & Key Response Time Online')}</h1>
        <p className="fa-kl-lead">
          {tr('Test your keyboard’s speed and responsiveness in seconds with our free online keyboard latency test. Whether you are a competitive gamer looking for zero input lag, a fast typist, or testing a new mechanical or wireless keyboard, this tool measures your reaction time, key hold time, tap speed and keystroke consistency directly in your browser—no downloads required.')}
        </p>

        <div className="fa-kl-tabs" role="tablist">
          {ORDER.map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={mode === k}
              onClick={() => switchMode(k)}
            >
              {tr(TESTS[k].name)}
            </button>
          ))}
        </div>

        <div className="fa-kl-grid">
          <div>
            <div
              ref={arenaRef}
              tabIndex={0}
              role="button"
              aria-label="Test area"
              className={`fa-kl-arena ${arenaCls}`}
              onClick={() => {
                if (mode === 'reaction' && (stateRef.current.state === 'idle' || stateRef.current.state === 'done')) {
                  startReaction();
                }
                arenaRef.current?.focus();
              }}
            >
              <div className="fa-kl-big">
                {bigVal}
                <small>{bigUnit}</small>
              </div>
              <div className="fa-kl-msg">{tr(msg)}</div>
              <div className="fa-kl-chips">
                {chips.map((c, idx) => (
                  <span key={idx} className="fa-kl-chip">{c}</span>
                ))}
              </div>
            </div>

            <div className="fa-kl-opts">
              {mode === 'reaction' && (
                <label>
                  {tr('Respond with')}{' '}
                  <select value={rKey} onChange={(e) => setRKey(e.target.value)}>
                    <option value="any">{tr('any key')}</option>
                    <option value="Space">{tr('Space only')}</option>
                  </select>
                </label>
              )}
              {mode === 'tap' && (
                <label>
                  {tr('Duration')}{' '}
                  <select
                    value={tapDur}
                    onChange={(e) => {
                      const v = +e.target.value;
                      setTapDur(v);
                      optRef.current.tapDur = v;
                      resetTest('tap');
                    }}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={30}>30</option>
                  </select>{' '}
                  {tr('seconds')}
                </label>
              )}
              {mode === 'chatter' && (
                <label>
                  {tr('Chatter threshold')}{' '}
                  <select value={chatThresh} onChange={(e) => setChatThresh(+e.target.value)}>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                    <option value={25}>25</option>
                    <option value={40}>40</option>
                  </select>{' '}
                  ms
                </label>
              )}
            </div>
          </div>

          <div className="fa-kl-card">
            <h2>{tr('Results')}</h2>
            <div className="fa-kl-stats">
              {[
                ['Samples', st ? st.n : 0],
                [mode === 'rollover' && st ? 'Max at once' : 'Average', st ? (mode === 'rollover' ? st.max : fmt(st.avg) + unit) : '--'],
                ['Median', st ? fmt(st.med) + unit : '--'],
                ['Best', st ? fmt(st.min) + unit : '--'],
                ['Worst', st ? fmt(st.max) + unit : '--'],
                ['Jitter (σ)', st ? fmt(st.sd) + unit : '--'],
                ['95th percentile', st ? fmt(st.p95) + unit : '--'],
                ['Test', tr(TESTS[mode].name)],
              ].map(([label, val], idx) => (
                <div key={idx} className="fa-kl-stat">
                  <span>{tr(String(label))}</span>
                  <b>{val}</b>
                </div>
              ))}
            </div>
            <div className="fa-kl-grade">{gradeText}</div>
            <canvas ref={histCanvasRef} className="fa-kl-canvas" aria-label="Distribution of samples" />
            <div className="fa-kl-row">
              <button className="pri" type="button" onClick={handleSave}>{tr(saveLabel)}</button>
              <button
                type="button"
                onClick={() => {
                  resetTest();
                  setUsedKeys({});
                }}
              >
                {tr('Reset test')}
              </button>
              <button type="button" onClick={handleCopy}>{tr(copyLabel)}</button>
            </div>
          </div>
        </div>

        <div className="fa-kl-card fa-kl-sec">
          <h2>{tr('Live keyboard map')}</h2>
          <div className="fa-kl-kb">
            {KB_ROWS.map((row, rIdx) => (
              <div key={rIdx} className="fa-kl-kbrow">
                {row.split(',').map((s) => {
                  const [c, wStr] = s.split(':');
                  const w = Number(wStr) || 1;
                  const isDn = Boolean(downKeys[c]);
                  const used = usedKeys[c];
                  const label = c in KEY_LABELS ? KEY_LABELS[c] : c.replace('Key', '').replace('Digit', '');
                  return (
                    <div
                      key={c}
                      className={`fa-kl-k${isDn ? ' dn' : ''}${used ? ' used' : ''}`}
                      style={{ flex: `${w} 1 0` }}
                      title={used ? `${c}: avg hold ${fmt(used.s / used.n, 0)} ms (${used.n} presses)` : undefined}
                    >
                      {label}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="fa-kl-legend">
            {tr('Keys light up as you press them. Keys you have used get brighter outlines, and hovering a key shows its average hold time.')}
          </p>
        </div>

        <div className="fa-kl-card fa-kl-sec">
          <h2>{tr('Saved runs')}</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>{tr('Date')}</th>
                  <th>{tr('Test')}</th>
                  <th>{tr('Samples')}</th>
                  <th>{tr('Average')}</th>
                  <th>{tr('Best')}</th>
                  <th>{tr('Median')}</th>
                </tr>
              </thead>
              <tbody>
                {history.length ? (
                  history.slice().reverse().slice(0, 12).map((r, i) => (
                    <tr key={i}>
                      <td>{r.d}</td>
                      <td>{tr(r.t)}</td>
                      <td>{r.n}</td>
                      <td>{r.a}</td>
                      <td>{r.b}</td>
                      <td>{r.m}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6}>{tr('No saved runs yet. Finish a test and select Save run.')}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="fa-kl-row">
            <button type="button" onClick={handleCsv}>{tr('Export CSV')}</button>
            <button type="button" onClick={() => saveHistoryList([])}>{tr('Clear history')}</button>
          </div>
        </div>

        <p className="fa-kl-note">
          {tr('How accurate is this? Browsers cannot see the electrical delay between your switch and the USB report, so no web page can measure hardware latency directly. These tests measure what the browser receives, using high-resolution event timestamps. Reaction results include your own reaction time and your display refresh rate. Compare keyboards by running the same test on each and looking at average and jitter.')}
        </p>

        <article className="fa-kl-seo">
          <h2>{tr('How to Use the Keyboard Latency Test')}</h2>
          <ol>
            <li><b>{tr('Focus on the test area:')}</b> {tr('Click inside the testing box on your screen.')}</li>
            <li><b>{tr('Press and release keys:')}</b> {tr('Tap any key on your keyboard rapidly or at a steady rhythm. Try testing both single keys (like WASD or Spacebar) and multiple keys.')}</li>
            <li><b>{tr('Analyze your results:')}</b> {tr('View your response time (in milliseconds), key press duration, and how consistent your keystrokes are.')}</li>
            <li><b>{tr('Compare setups:')}</b> {tr('Run the test across different USB ports, wireless modes (Bluetooth vs. 2.4GHz dongle), or keyboards to find your fastest setup.')}</li>
          </ol>

          <h2>{tr('Why Keyboard Latency Matters')}</h2>
          <p>{tr('Every millisecond counts when it comes to hardware responsiveness. High keyboard input lag creates a noticeable delay between pressing a physical switch and seeing the action register on your monitor.')}</p>
          <ul>
            <li><b>{tr('Competitive gaming:')}</b> {tr('In fast-paced FPS, MOBA, and rhythm games, lower latency ensures instant character movement, strafing, and ability execution.')}</li>
            <li><b>{tr('Typing accuracy and speed:')}</b> {tr('Low-latency keyboards prevent missed characters and double-typing (key chatter) during high-WPM typing sessions.')}</li>
            <li><b>{tr('Hardware troubleshooting:')}</b> {tr('Testing response times helps you identify faulty switches, USB bandwidth bottlenecks, or wireless interference.')}</li>
          </ul>

          <h2>{tr('Key Metrics Explained')}</h2>
          <ul>
            <li><b>{tr('Key press duration (hold time):')}</b> {tr('The time in milliseconds (ms) between pressing a key down (keydown) and releasing it (keyup).')}</li>
            <li><b>{tr('Scan rate and polling rate (Hz):')}</b> {tr('How frequently your keyboard reports its status to your PC. Standard office keyboards run at 125Hz (8ms delay), while gaming keyboards typically run at 1000Hz (1ms delay) up to 8000Hz (0.125ms delay).')}</li>
            <li><b>{tr('Input delay consistency (jitter):')}</b> {tr('Measures how stable your keystrokes are. Lower variance means more predictable performance.')}</li>
          </ul>

          <h2>{tr('How to Reduce Keyboard Input Lag')}</h2>
          <p>{tr('If your test results show higher delay than expected, try these quick optimizations:')}</p>
          <ul>
            <li><b>{tr('Switch to a wired or 2.4GHz connection:')}</b> {tr('Avoid Bluetooth for gaming, as it introduces significant wireless latency compared to a wired USB cable or dedicated 2.4GHz receiver.')}</li>
            <li><b>{tr('Use motherboard rear USB ports:')}</b> {tr('Plug your keyboard directly into the rear I/O panel of your PC rather than front-panel ports or unpowered USB hubs.')}</li>
            <li><b>{tr('Increase polling rate in software:')}</b> {tr('Open your keyboard’s companion software (e.g., Razer Synapse, Logitech G HUB, Corsair iCUE, Wooting Wootility) and set the polling rate to 1000Hz or higher.')}</li>
            <li><b>{tr('Disable Filter Keys in Windows:')}</b> {tr('Go to Settings > Accessibility > Keyboard and ensure Filter Keys is turned off, as it intentionally delays repeated keystrokes.')}</li>
            <li><b>{tr('Update drivers and firmware:')}</b> {tr('Keep your keyboard firmware and USB chipset drivers up to date.')}</li>
          </ul>

          <h2>{tr('Frequently Asked Questions (FAQs)')}</h2>
          <h3>{tr('What is a good keyboard latency for gaming?')}</h3>
          <p>{tr('For competitive gaming, a total latency of 1ms to 5ms is ideal. High-end mechanical and Hall Effect (magnetic) gaming keyboards with a 1000Hz to 8000Hz polling rate easily achieve this range. Anything under 10ms feels virtually instantaneous to most users.')}</p>
          <h3>{tr('How does an online keyboard latency test work?')}</h3>
          <p>{tr('Browser-based keyboard testers use JavaScript event listeners (keydown and keyup) paired with high-resolution performance timers (performance.now()) to measure the intervals between key presses and release times. (Note: Browser-level tests measure OS-to-browser timing and hold duration; true end-to-end hardware latency requires external physical measurement tools).')}</p>
          <h3>{tr('Does a mechanical keyboard have lower latency than a membrane keyboard?')}</h3>
          <p>{tr('Yes, in most cases. Mechanical and optical/magnetic switches actuate faster and use higher polling rates (1000Hz+), whereas standard office membrane keyboards are usually capped at a 125Hz polling rate (8ms minimum delay) and have slower debounce algorithms.')}</p>
          <h3>{tr('Why is my wireless keyboard lagging?')}</h3>
          <p>{tr('Wireless lag is usually caused by using Bluetooth instead of a 2.4GHz USB dongle, signal interference from nearby routers or USB 3.0 ports, or a low battery triggering power-saving mode. Moving the USB receiver closer to your keyboard using an extension cable often fixes the issue.')}</p>
          <h3>{tr('What is keyboard polling rate (Hz) vs. scan rate?')}</h3>
          <ul>
            <li><b>{tr('Polling rate')}</b> {tr('is how often your computer asks the keyboard for new data (e.g., 1000Hz = 1,000 times per second, or every 1ms).')}</li>
            <li><b>{tr('Scan rate')}</b> {tr('is how often the keyboard’s internal microcontroller checks its own switch matrix for a key press. Both need to be fast for minimal input delay.')}</li>
          </ul>
          <h3>{tr('What is debounce time on a keyboard?')}</h3>
          <p>{tr('Debounce time is a built-in safety delay (usually 1ms to 10ms) that prevents a single physical key press from registering multiple times due to microscopic metal contact bounce. Lowering debounce time in your keyboard software reduces input latency, though setting it too low on older switches may cause double-clicking.')}</p>
        </article>
      </div>
    </div>
  );
}
