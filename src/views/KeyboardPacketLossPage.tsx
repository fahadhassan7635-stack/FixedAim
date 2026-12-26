"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLang } from '../contexts/LanguageContext';

type Mode = 'alt' | 'type' | 'free';

const RUNS_KEY = 'fa-kb-runs';
const TARGET_SENTENCE = 'The quick brown fox jumps over the lazy dog';

const HELP: Record<Mode, string> = {
  alt: 'Alternate F and J steadily. Do not roll or mash the keys.',
  type: 'Type the sentence exactly, then press Check. Your own typos also count, so type at a comfortable speed.',
  free: 'Press and hold any keys to check chatter, rollover and stuck keys.',
};

const MODE_LABELS: Record<Mode, string> = {
  alt: 'Rhythm test: alternate F and J',
  type: 'Typing accuracy test',
  free: 'Free key test',
};

interface KeyState {
  n: number;
  miss: number;
  dbl: number;
  orphan: number;
  roll: number;
  holds: number[];
  down: Map<string, number>;
  up: Record<string, number>;
  last: string;
  rows: Array<[string, string, string]>;
  chips: Record<string, { label: string; down: boolean; bad: boolean }>;
}

function makeFresh(): KeyState {
  return {
    n: 0,
    miss: 0,
    dbl: 0,
    orphan: 0,
    roll: 0,
    holds: [],
    down: new Map(),
    up: {},
    last: '',
    rows: [],
    chips: {},
  };
}

export default function KeyboardPacketLossPage() {
  const { localeHref } = useLang();
  const stateRef = useRef<KeyState>(makeFresh());
  const modeRef = useRef<Mode>('alt');
  const chatRef = useRef(30);
  const logRef = useRef<string[]>([]);

  const [mode, setMode] = useState<Mode>('alt');
  const [chatLimit, setChatLimit] = useState(30);
  const [typed, setTyped] = useState('');
  const [status, setStatus] = useState('');
  const [runs, setRuns] = useState<string[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const [chips, setChips] = useState<
    Array<{ code: string; label: string; down: boolean; bad: boolean }>
  >([]);
  const [stats, setStats] = useState({
    n: 0,
    miss: 0,
    loss: '–',
    dbl: 0,
    orphan: 0,
    roll: 0,
    avgHold: '–',
    heldNow: 0,
  });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    chatRef.current = chatLimit;
  }, [chatLimit]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(RUNS_KEY) || '[]');
      if (Array.isArray(saved)) setRuns(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const syncUi = () => {
    const s = stateRef.current;
    const total = s.n + s.miss;
    const rate = total ? (s.miss / total) * 100 : 0;
    const avgHold = s.holds.length
      ? String(Math.round(s.holds.reduce((a, b) => a + b, 0) / s.holds.length))
      : '–';
    setStats({
      n: s.n,
      miss: s.miss,
      loss: s.n && modeRef.current !== 'free' ? `${rate.toFixed(2)}%` : '–',
      dbl: s.dbl,
      orphan: s.orphan,
      roll: s.roll,
      avgHold,
      heldNow: s.down.size,
    });
    setChips(
      Object.entries(s.chips).map(([code, v]) => ({
        code,
        label: v.label,
        down: v.down,
        bad: v.bad,
      }))
    );
  };

  const note = (text: string) => {
    logRef.current = [text, ...logRef.current].slice(0, 100);
    setLog(logRef.current);
  };

  const ensureChip = (code: string) => {
    const s = stateRef.current;
    if (!s.chips[code]) {
      s.chips[code] = {
        label: code.replace(/^(Key|Digit)/, ''),
        down: false,
        bad: false,
      };
    }
    return s.chips[code];
  };

  const resetAll = (nextMode?: Mode) => {
    const targetMode = nextMode ?? modeRef.current;
    modeRef.current = targetMode;
    stateRef.current = makeFresh();
    logRef.current = [];
    setLog([]);
    setTyped('');
    setStatus('');
    syncUi();
  };

  const handleModeChange = (nextMode: Mode) => {
    setMode(nextMode);
    resetAll(nextMode);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement | HTMLInputElement>) => {
    if (e.code === 'Tab' || e.nativeEvent.isComposing) return;
    if (e.currentTarget.id === 'kpl-pad') e.preventDefault();
    if (e.repeat) return;

    const s = stateRef.current;
    const t = e.timeStamp;
    const k = e.code;

    s.n++;
    s.down.set(k, t);
    s.roll = Math.max(s.roll, s.down.size);
    s.rows.push([t.toFixed(1), k, 'down']);

    const c = ensureChip(k);
    c.down = true;

    const fast = s.up[k] !== undefined && t - s.up[k] < chatRef.current;
    if (fast) {
      s.dbl++;
      c.bad = true;
      note(`${k} double press, ${(t - s.up[k]).toFixed(1)} ms after release`);
    }

    if (modeRef.current === 'alt') {
      if (k !== 'KeyF' && k !== 'KeyJ') {
        setStatus('Use only F and J in this test.');
      } else {
        if (k === s.last && !fast) {
          s.miss++;
          note(`Rhythm break: ${k} twice in a row`);
        }
        s.last = k;
        setStatus(
          s.n < 100
            ? `${100 - s.n} presses to go.`
            : '100 presses reached. Save your result.'
        );
      }
    }

    if (modeRef.current === 'type' && e.key === 'Enter') {
      checkTyping();
      return;
    }

    syncUi();
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLDivElement | HTMLInputElement>) => {
    if (e.code === 'Tab' || e.nativeEvent.isComposing) return;
    const s = stateRef.current;
    const k = e.code;
    const t = e.timeStamp;
    s.rows.push([t.toFixed(1), k, 'up']);

    if (s.down.has(k)) {
      const start = s.down.get(k)!;
      s.holds.push(t - start);
      s.down.delete(k);
    } else if (k !== 'PrintScreen') {
      s.orphan++;
      note(`${k} released, but its press was not seen`);
    }
    s.up[k] = t;
    const c = ensureChip(k);
    c.down = false;
    syncUi();
  };

  const handleBlur = () => {
    const s = stateRef.current;
    s.down.clear();
    Object.values(s.chips).forEach((c) => {
      c.down = false;
    });
    syncUi();
  };

  const checkTyping = () => {
    const a = TARGET_SENTENCE;
    const b = typed;
    if (!b) {
      setStatus('Type the sentence first.');
      return;
    }
    let d: Array<[number, number, number]> = Array.from(
      { length: b.length + 1 },
      (_, j) => [j, 0, j]
    );
    for (let i = 1; i <= a.length; i++) {
      const r: Array<[number, number, number]> = [[i, i, 0]];
      for (let j = 1; j <= b.length; j++) {
        const [c, m, x] = d[j - 1];
        const sub = a[i - 1] !== b[j - 1] ? 1 : 0;
        const candidates: Array<[number, number, number]> = [
          [c + sub, m, x],
          [d[j][0] + 1, d[j][1] + 1, d[j][2]],
          [r[j - 1][0] + 1, r[j - 1][1], r[j - 1][2] + 1],
        ];
        candidates.sort((p, q) => p[0] - q[0]);
        r[j] = candidates[0];
      }
      d = r;
    }
    const [errors, missed, extra] = d[b.length];
    stateRef.current.miss = missed;
    syncUi();
    setStatus(`${missed} missing, ${extra} extra, ${errors - missed - extra} wrong characters.`);
  };

  const getSummary = () => {
    const s = stateRef.current;
    return `${MODE_LABELS[modeRef.current]}: ${s.n} presses, ${s.miss} suspected misses, ${s.dbl} double presses, ${s.orphan} releases without press`;
  };

  const saveResult = () => {
    if (!stateRef.current.n) {
      setStatus('Press some keys before saving.');
      return;
    }
    const next = [`${new Date().toLocaleString()} | ${getSummary()}`, ...runs].slice(0, 10);
    setRuns(next);
    try {
      localStorage.setItem(RUNS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setStatus('Result saved in this browser.');
  };

  const copySummary = async () => {
    const text = getSummary();
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Summary copied.');
    } catch {
      setStatus(text);
    }
  };

  const downloadCsv = () => {
    const s = stateRef.current;
    if (!s.rows.length) {
      setStatus('Press some keys before downloading.');
      return;
    }
    const blob = new Blob(['time_ms,key,event\n' + s.rows.join('\n')], {
      type: 'text/csv',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'keyboard-events.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="kpl-wrap">
      <style>{`
        .kpl-wrap {
          --kpl-ink: #141a2e;
          --kpl-mut: #566079;
          --kpl-line: #cfd5e3;
          --kpl-blue: #2f4bff;
          --kpl-red: #d92d35;
          max-width: 1040px;
          margin: 0 auto;
          padding: 24px 16px 64px;
          color: var(--kpl-ink);
          font: 16px/1.55 Barlow, system-ui, sans-serif;
        }
        .kpl-wrap * { box-sizing: border-box; }
        .kpl-wrap h1, .kpl-wrap h2, .kpl-v {
          font-family: 'Chakra Petch', system-ui, sans-serif;
          line-height: 1.15;
        }
        .kpl-wrap h1 {
          font-size: clamp(1.8rem, 5vw, 2.8rem);
          margin: 0 0 6px;
          color: var(--kpl-ink);
        }
        .kpl-wrap h2 {
          font-size: 1.25rem;
          margin: 36px 0 10px;
          color: var(--kpl-ink);
        }
        .kpl-wrap p { max-width: 70ch; }
        .kpl-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 14px 0;
        }
        .kpl-wrap select,
        .kpl-wrap button,
        .kpl-wrap input {
          font: inherit;
          color: var(--kpl-ink);
          background: transparent;
          border: 1px solid var(--kpl-line);
          border-radius: 6px;
          padding: 8px 12px;
        }
        .kpl-wrap button { cursor: pointer; font-weight: 600; }
        .kpl-wrap :focus-visible {
          outline: 3px solid var(--kpl-blue);
          outline-offset: 2px;
        }
        .kpl-pad {
          border: 2px dashed var(--kpl-line);
          border-radius: 10px;
          padding: 36px 16px;
          text-align: center;
          font-size: 1.2rem;
          cursor: text;
        }
        .kpl-pad:focus {
          border: 2px solid var(--kpl-blue);
        }
        .kpl-box { width: 100%; max-width: 520px; }
        .kpl-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 8px;
          margin: 14px 0;
        }
        .kpl-stats div {
          border: 1px solid var(--kpl-line);
          border-radius: 8px;
          padding: 10px 14px;
          color: var(--kpl-mut);
          font-size: 0.85rem;
        }
        .kpl-v {
          display: block;
          color: var(--kpl-ink);
          font-size: 1.6rem;
          font-variant-numeric: tabular-nums;
        }
        .kpl-keys {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          min-height: 36px;
        }
        .kpl-keys span {
          border: 1px solid var(--kpl-line);
          border-bottom-width: 4px;
          border-radius: 6px;
          padding: 3px 9px;
          font-size: 0.85rem;
        }
        .kpl-keys span.down {
          border-color: var(--kpl-blue);
          color: var(--kpl-blue);
        }
        .kpl-keys span.bad {
          border-color: var(--kpl-red);
          color: var(--kpl-red);
        }
        .kpl-log {
          max-height: 220px;
          overflow: auto;
          padding-left: 20px;
        }
        .kpl-wrap details {
          border-bottom: 1px solid var(--kpl-line);
          padding: 10px 0;
        }
        .kpl-wrap summary { cursor: pointer; font-weight: 600; }
      `}</style>

      <h1>Wireless Keyboard Packet Drop Detector</h1>
      <p>
        Find missed keystrokes, double typing and stuck keys. Choose a test, then click the box
        and start typing.
      </p>

      <div className="kpl-bar">
        <select
          aria-label="Test type"
          value={mode}
          onChange={(e) => handleModeChange(e.target.value as Mode)}
        >
          <option value="alt">Rhythm test: alternate F and J</option>
          <option value="type">Typing accuracy test</option>
          <option value="free">Free key test</option>
        </select>
        <select
          aria-label="Double typing limit"
          value={chatLimit}
          onChange={(e) => setChatLimit(Number(e.target.value))}
        >
          <option value={30}>Double press under 30 ms</option>
          <option value={50}>Double press under 50 ms</option>
          <option value={80}>Double press under 80 ms</option>
        </select>
        <button type="button" onClick={() => resetAll()}>
          Reset
        </button>
        <button type="button" onClick={saveResult}>
          Save result
        </button>
        <button type="button" onClick={copySummary}>
          Copy summary
        </button>
        <button type="button" onClick={downloadCsv}>
          Download CSV
        </button>
      </div>

      <p>{HELP[mode]}</p>

      {mode === 'type' ? (
        <div>
          <p style={{ userSelect: 'none' }} onCopy={(e) => e.preventDefault()}>
            <b>{TARGET_SENTENCE}</b>
          </p>
          <input
            className="kpl-box"
            type="text"
            maxLength={48}
            aria-label="Type the sentence here"
            spellCheck={false}
            autoComplete="off"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            onBlur={handleBlur}
            onPaste={(e) => {
              e.preventDefault();
              setStatus('Pasting is turned off. Please type the sentence.');
            }}
            onDrop={(e) => {
              e.preventDefault();
              setStatus('Pasting is turned off. Please type the sentence.');
            }}
            onBeforeInput={(e) => {
              const native = e.nativeEvent as InputEvent;
              if (/Paste|Drop|Replacement/.test(native.inputType || '')) {
                e.preventDefault();
              }
            }}
          />
          <div className="kpl-bar">
            <button type="button" onClick={checkTyping}>
              Check my typing
            </button>
          </div>
        </div>
      ) : (
        <div
          id="kpl-pad"
          className="kpl-pad"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onBlur={handleBlur}
        >
          Click here, then press keys. Press Tab to leave.
        </div>
      )}

      <p role="status" style={{ fontWeight: 600, minHeight: '1.5em' }}>
        {status}
      </p>

      <div className="kpl-stats">
        <div>
          Key presses
          <span className="kpl-v">{stats.n}</span>
        </div>
        <div>
          Suspected misses
          <span className="kpl-v">{stats.miss}</span>
        </div>
        <div>
          Miss rate
          <span className="kpl-v">{stats.loss}</span>
        </div>
        <div>
          Double presses
          <span className="kpl-v">{stats.dbl}</span>
        </div>
        <div>
          Releases without press
          <span className="kpl-v">{stats.orphan}</span>
        </div>
        <div>
          Most keys at once
          <span className="kpl-v">{stats.roll}</span>
        </div>
        <div>
          Average hold (ms)
          <span className="kpl-v">{stats.avgHold}</span>
        </div>
        <div>
          Keys held now
          <span className="kpl-v">{stats.heldNow}</span>
        </div>
      </div>

      <h2>Keys detected</h2>
      <div className="kpl-keys">
        {chips.map((c) => (
          <span
            key={c.code}
            className={`${c.down ? 'down ' : ''}${c.bad ? 'bad' : ''}`.trim()}
          >
            {c.label}
          </span>
        ))}
      </div>

      <h2>Event log</h2>
      <ol className="kpl-log">
        {log.map((entry, idx) => (
          <li key={`${idx}-${entry.slice(0, 12)}`}>{entry}</li>
        ))}
      </ol>

      <h2>Saved results</h2>
      <ul>
        {runs.map((r, i) => (
          <li key={`${i}-${r.slice(0, 16)}`}>{r}</li>
        ))}
      </ul>

      <article>
        <h2>Wireless keyboard packet loss test</h2>
        <p>
          You press W and your character keeps standing still. Or a letter shows up twice, or not
          at all. These moments are annoying in games and just as annoying in an email. This free
          online keyboard test helps you catch missed keystrokes and double typing right in your
          browser.
        </p>

        <h2>How to check if your wireless keyboard is dropping keys</h2>
        <p>
          Start with the rhythm test. Press F and J one after the other at a steady pace for about
          a hundred presses. If the page sees the same key twice in a row, either a press went
          missing or one registered twice. Then try the typing accuracy test for everyday use.
        </p>

        <h2>Keyboard double typing and chatter test</h2>
        <p>
          Key chatter happens when one press registers more than once. It is often linked to a
          worn or dirty switch, so it is not always a wireless problem. The detector marks a key
          when it comes back down very soon after being released.
        </p>

        <h2>Stuck key, ghosting and key rollover test</h2>
        <p>
          Use the free key test to press every key and watch it appear. Hold several keys together
          to see how many register at once, which matters for FPS movement, MOBA combos and rhythm
          games. A key that stays highlighted after you let go may be stuck or may have lost its
          release signal.
        </p>

        <h2>How to fix wireless keyboard lag and missed keys</h2>
        <ul>
          <li>Move the 2.4GHz receiver closer, ideally with a short USB extension cable.</li>
          <li>Keep it away from Wi-Fi routers and USB 3.0 devices.</li>
          <li>Charge the keyboard or fit fresh batteries.</li>
          <li>Compare Bluetooth, dongle and wired modes if your keyboard has them.</li>
          <li>Turn off Filter Keys and check your keyboard software and firmware.</li>
          <li>Clean under the problem keycap, or swap the switch on a hot-swap board.</li>
        </ul>

        <h2>Questions about keyboard testing</h2>
        <details>
          <summary>Can this measure real wireless packet loss?</summary>
          <p>
            No. A browser cannot see the radio link, and it cannot know about a key you pressed if
            nothing arrived. These tests look for signs of missed input. A typing mistake can look
            the same, so repeat the test and compare with a cable.
          </p>
        </details>
        <details>
          <summary>Why do some keys not show up?</summary>
          <p>
            The Fn key and some system or media shortcuts are handled by the keyboard or operating
            system and never reach the page.
          </p>
        </details>
        <details>
          <summary>Does it work with mechanical keyboards?</summary>
          <p>
            Yes. It works with mechanical and membrane keyboards, wired or wireless, from any
            brand.
          </p>
        </details>
      </article>

      <section style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid var(--kpl-line)' }}>
        <h2 style={{ marginTop: 0 }}>Related Tools &amp; Diagnostics</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <Link href={localeHref('/mouse-packet-loss')}>Mouse Packet Loss Test</Link>
          <Link href={localeHref('/keyboard-latency')}>Keyboard Latency Test</Link>
          <Link href={localeHref('/key-visualizer')}>Key Visualizer</Link>
          <Link href={localeHref('/spacebar')}>Spacebar Counter</Link>
          <Link href={localeHref('/accuracy')}>Accuracy Test</Link>
          <Link href={localeHref('/reaction-time')}>Reaction Time Test</Link>
          <Link href={localeHref('/hz-test')}>Monitor Hz Test</Link>
          <Link href={localeHref('/keyboard')}>All Keyboard Tools</Link>
        </div>
      </section>
    </div>
  );
}
