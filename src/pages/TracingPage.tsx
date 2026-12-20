import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eraser,
  Printer,
  Volume2,
  X,
} from 'lucide-react';
import { CelebrationOverlay } from '../components/CelebrationOverlay';
import { JugnuMascotSvg } from '../components/JugnuScene';
import { TopNav } from '../components/TopNav';
import {
  ABC_ITEMS,
  ALIF_BAY_ITEMS,
  NUMBER_ITEMS,
} from '../data/learningData';
import { TracingMode } from '../types';
import {
  playSuccessChime,
  playTapChime,
  speakBilingual,
  speakLines,
  speakSweetPraise,
} from '../utils/speech';

interface TracingPageProps {
  initialMode?: TracingMode;
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

interface TracingEntry {
  glyph: string;
  label: string;
  sublabel: string;
  spoken: string;
  urduRoman?: string;
  urduScript?: string;
  isUrdu?: boolean;
  emoji?: string;
}

const MODE_TABS: { id: TracingMode; label: string; color: string }[] = [
  { id: 'abc', label: 'ABC Tracing', color: 'bg-rose-500 text-white shadow-[0_4px_0_#9f1239]' },
  { id: 'numbers', label: '123 Tracing', color: 'bg-amber-400 text-amber-950 shadow-[0_4px_0_#b45309]' },
  { id: 'alifbay', label: 'Alif Bay Tracing', color: 'bg-sky-500 text-white shadow-[0_4px_0_#0369a1]' },
];

function getEntries(mode: TracingMode): TracingEntry[] {
  if (mode === 'abc') {
    return ABC_ITEMS.map((item) => ({
      glyph: item.letter,
      label: `${item.letter} for ${item.word}`,
      sublabel: `${item.letter} ${item.lower}`,
      spoken: `${item.letter}. Trace the letter ${item.letter}, for ${item.word}!`,
      emoji: item.emoji,
    }));
  }
  if (mode === 'numbers') {
    return NUMBER_ITEMS.map((item) => ({
      glyph: String(item.value),
      label: `${item.value} — ${item.word}`,
      sublabel: `${item.urduScript} · ${item.urduRoman}`,
      spoken: `${item.value}. Trace the number ${item.value}, ${item.word}!`,
      urduRoman: item.urduRoman,
      urduScript: item.urduScript,
    }));
  }
  return ALIF_BAY_ITEMS.map((item) => ({
    glyph: item.letter,
    label: item.phrase,
    sublabel: `${item.wordUrdu} · ${item.english}`,
    spoken: item.phrase,
    urduRoman: item.wordRoman,
    urduScript: item.wordUrdu,
    isUrdu: true,
    emoji: item.emoji,
  }));
}

function PrintableWorksheetSheet({
  entry,
  mode,
}: {
  entry: TracingEntry;
  mode: TracingMode;
}) {
  const cols = mode === 'alifbay' ? 4 : entry.glyph.length > 1 ? 3 : 4;
  const rows = [0, 1, 2, 3];
  const fontClass = entry.isUrdu ? 'font-urdu-clear' : 'font-display';

  return (
    <div className="worksheet-page mx-auto w-full max-w-[760px] rounded-xl border-2 border-slate-300 bg-white p-6 text-slate-900 print:max-w-none print:rounded-none print:border-0 print:p-4">
      {/* Header */}
      <div className="flex items-end justify-between border-b-2 border-dashed border-slate-400 pb-3">
        <div>
          <p className="font-display text-2xl font-bold text-slate-900">
            Jugnu Kids — Tracing Worksheet
          </p>
          <p className="text-sm font-semibold text-slate-600">
            {mode === 'abc'
              ? 'ABC Letters Practice'
              : mode === 'numbers'
                ? '123 Numbers Practice'
                : 'Alif Bay Urdu Practice'}
          </p>
        </div>
        <div className="text-right text-sm font-semibold text-slate-700">
          <p>Name: ___________________</p>
          <p className="mt-1">Date: _______________</p>
        </div>
      </div>

      {/* Hero Big Dotted Letter Box */}
      <div className="my-5 flex items-center justify-between gap-6 rounded-2xl border-2 border-slate-300 px-6 py-4">
        <div className="flex-1 text-center">
          <svg
            viewBox="0 0 220 150"
            className="mx-auto h-36 w-52"
            role="img"
            aria-label={`Dotted ${entry.glyph}`}
          >
            <line x1="10" y1="30" x2="210" y2="30" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="10" y1="78" x2="210" y2="78" stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 6" />
            <line x1="10" y1="126" x2="210" y2="126" stroke="#cbd5e1" strokeWidth="2" />
            <text
              x="110"
              y={entry.isUrdu ? '106' : '122'}
              textAnchor="middle"
              fill="none"
              stroke="#475569"
              strokeWidth="3.5"
              strokeDasharray="4 7"
              strokeLinecap="round"
              strokeLinejoin="round"
              fontSize={entry.isUrdu ? '96' : entry.glyph.length > 1 ? '102' : '126'}
              fontWeight="700"
              fontFamily={
                entry.isUrdu
                  ? '"Noto Naskh Arabic", sans-serif'
                  : '"Fredoka", "Nunito", sans-serif'
              }
            >
              {entry.glyph}
            </text>
          </svg>
        </div>

        <div className="flex flex-col items-center text-center">
          <p className={`text-3xl font-bold text-slate-900 ${fontClass}`}>
            {entry.label}
          </p>
          <p className="mt-1 text-base font-semibold text-slate-600">
            Trace carefully along the dots!
          </p>
          <div className="mt-3 flex items-center gap-2 text-2xl text-slate-400">
            <span>☆</span>
            <span>☆</span>
            <span>☆</span>
          </div>
        </div>
      </div>

      {/* Practice Rows with Dotted Letters */}
      <div className="flex flex-col gap-4">
        {rows.map((r) => (
          <div
            key={r}
            dir={entry.isUrdu ? 'rtl' : 'ltr'}
            className="grid gap-2 border-b border-slate-300 pb-2"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: cols }, (_, c) => {
              const isSolidGuide = r === 0 && c === 0;
              return (
                <div
                  key={c}
                  className="relative flex h-24 items-center justify-center border-r border-dashed border-slate-200 last:border-r-0"
                >
                  {/* Primary writing line guides */}
                  <div className="pointer-events-none absolute inset-x-1 top-3 border-t border-slate-200" />
                  <div className="pointer-events-none absolute inset-x-1 top-1/2 border-t border-dashed border-slate-300" />
                  <div className="pointer-events-none absolute inset-x-1 bottom-3 border-t border-slate-300" />

                  <svg viewBox="0 0 120 96" className="relative z-10 h-20 w-full">
                    <text
                      x="60"
                      y={entry.isUrdu ? '66' : '74'}
                      textAnchor="middle"
                      fill={isSolidGuide ? '#cbd5e1' : 'none'}
                      stroke={isSolidGuide ? '#475569' : '#64748b'}
                      strokeWidth={isSolidGuide ? '1.8' : '2.8'}
                      strokeDasharray={isSolidGuide ? undefined : '3 6'}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fontSize={entry.isUrdu ? '62' : entry.glyph.length > 1 ? '62' : '76'}
                      fontWeight="700"
                      fontFamily={
                        entry.isUrdu
                          ? '"Noto Naskh Arabic", sans-serif'
                          : '"Fredoka", "Nunito", sans-serif'
                      }
                    >
                      {entry.glyph}
                    </text>
                  </svg>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <p className="mt-4 text-center text-xs font-semibold text-slate-500">
        Made with love for little learners · Jugnu Kids
      </p>
    </div>
  );
}

export function TracingPage({
  initialMode = 'abc',
  onHome,
  muted,
  onToggleMute,
}: TracingPageProps) {
  const [mode, setMode] = useState<TracingMode>(initialMode);
  const [index, setIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [confettiSeed, setConfettiSeed] = useState(0);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [printScope, setPrintScope] = useState<'single' | 'all'>('single');
  const [fontsReadyTick, setFontsReadyTick] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const hueRef = useRef(0);
  const samplePointsRef = useRef<{ x: number; y: number; hit: boolean }[]>([]);
  const completedRef = useRef(false);
  const inkLayerRef = useRef<HTMLCanvasElement | null>(null);

  const entries = useMemo(() => getEntries(mode), [mode]);
  const entry = entries[index] ?? entries[0];

  // Re-render dotted canvas guide once custom Google fonts finish loading (important for Urdu!)
  useEffect(() => {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        setFontsReadyTick((t) => t + 1);
      });
    }
  }, []);

  const announceEntry = useCallback((item: TracingEntry) => {
    if (item.isUrdu && item.urduScript && item.urduRoman) {
      speakBilingual(item.label, `${item.urduRoman}`, item.urduScript);
    } else {
      speakLines([
        { text: item.glyph },
        { text: item.label },
      ]);
    }
  }, []);

  // Switch mode/index cleanly (speech fires synchronously on pointerdown)
  const applyMode = (nextMode: TracingMode) => {
    setMode(nextMode);
    setIndex(0);
    setCompleted(false);
    completedRef.current = false;
    setProgressPct(0);
  };

  const applyIndex = (nextIdx: number) => {
    const safeIdx = (nextIdx + entries.length) % entries.length;
    setIndex(safeIdx);
    setCompleted(false);
    completedRef.current = false;
    setProgressPct(0);
  };

  // Build dotted guide mask + sample points for completion detection
  const drawBaseAndMask = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(260, Math.round(rect.width));
    const cssH = Math.max(260, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);

    // Offscreen ink layer so rainbow strokes stay clean above the dotted guide
    const inkCanvas = document.createElement('canvas');
    inkCanvas.width = canvas.width;
    inkCanvas.height = canvas.height;
    inkLayerRef.current = inkCanvas;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintGuide(ctx, cssW, cssH, entry);

    // Build hit-test sample points along the real glyph shape using an offscreen mask
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = cssW;
    maskCanvas.height = cssH;
    const mCtx = maskCanvas.getContext('2d');
    if (!mCtx) return;

    const fontSize = getFontSize(cssW, cssH, entry);
    const fontFamily = entry.isUrdu
      ? '"Noto Naskh Arabic", "Noto Nastaliq Urdu", sans-serif'
      : '"Fredoka", "Nunito", sans-serif';
    mCtx.fillStyle = '#000000';
    mCtx.textAlign = 'center';
    mCtx.textBaseline = 'middle';
    mCtx.font = `700 ${fontSize}px ${fontFamily}`;
    mCtx.fillText(entry.glyph, cssW / 2, cssH / 2 + (entry.isUrdu ? -8 : 8));

    const data = mCtx.getImageData(0, 0, cssW, cssH).data;
    const step = 12;
    const pts: { x: number; y: number; hit: boolean }[] = [];
    for (let y = 0; y < cssH; y += step) {
      for (let x = 0; x < cssW; x += step) {
        const alpha = data[(y * cssW + x) * 4 + 3];
        if (alpha > 120) {
          pts.push({ x, y, hit: false });
        }
      }
    }
    samplePointsRef.current = pts;
    completedRef.current = false;
    setCompleted(false);
    setProgressPct(0);
  }, [entry]);

  useEffect(() => {
    drawBaseAndMask();
    const handleResize = () => drawBaseAndMask();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawBaseAndMask, fontsReadyTick]);

  const compositeFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const inkCanvas = inkLayerRef.current;
    if (!canvas || !inkCanvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = canvas.width / dpr;
    const cssH = canvas.height / dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    paintGuide(ctx, cssW, cssH, entry);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(inkCanvas, 0, 0);
  }, [entry]);

  const handleClear = () => {
    playTapChime();
    const inkCanvas = inkLayerRef.current;
    if (inkCanvas) {
      const iCtx = inkCanvas.getContext('2d');
      iCtx?.clearRect(0, 0, inkCanvas.width, inkCanvas.height);
    }
    for (const p of samplePointsRef.current) p.hit = false;
    completedRef.current = false;
    setCompleted(false);
    setProgressPct(0);
    hueRef.current = 0;
    compositeFrame();
  };

  const triggerCelebration = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setCompleted(true);
    setProgressPct(100);
    setConfettiSeed((s) => s + 1);
    speakSweetPraise(`Great job tracing ${entry.isUrdu ? entry.label : entry.glyph}!`);
    playSuccessChime();

    // Add a shiny star to localStorage progress
    try {
      const cur = Number(localStorage.getItem('jugnu_kids_quiz_stars') || '0');
      localStorage.setItem('jugnu_kids_quiz_stars', String(cur + 1));
    } catch {
      // Ignore storage errors
    }
  }, [entry]);

  const registerStrokeCoverage = (x: number, y: number, brushRadius: number) => {
    const pts = samplePointsRef.current;
    if (!pts.length || completedRef.current) return;

    const rSq = brushRadius * brushRadius;
    let hitCount = 0;
    for (const p of pts) {
      if (!p.hit) {
        const dx = p.x - x;
        const dy = p.y - y;
        if (dx * dx + dy * dy <= rSq) {
          p.hit = true;
        }
      }
      if (p.hit) hitCount++;
    }

    const ratio = hitCount / pts.length;
    const pct = Math.min(100, Math.round((ratio / 0.54) * 100));
    setProgressPct(pct);

    if (ratio >= 0.54) {
      triggerCelebration();
    }
  };

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const drawRainbowDotOrSegment = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const inkCanvas = inkLayerRef.current;
    const canvas = canvasRef.current;
    if (!inkCanvas || !canvas) return;
    const iCtx = inkCanvas.getContext('2d');
    if (!iCtx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    iCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const brushSize = Math.max(22, Math.min(34, (canvas.width / dpr) * 0.068));
    hueRef.current = (hueRef.current + 4.5) % 360;
    const color = `hsl(${hueRef.current}, 92%, 52%)`;

    iCtx.lineCap = 'round';
    iCtx.lineJoin = 'round';
    iCtx.lineWidth = brushSize;
    iCtx.strokeStyle = color;
    iCtx.shadowColor = color;
    iCtx.shadowBlur = 4;

    iCtx.beginPath();
    iCtx.moveTo(from.x, from.y);
    iCtx.lineTo(to.x + 0.01, to.y + 0.01);
    iCtx.stroke();

    compositeFrame();
    registerStrokeCoverage(to.x, to.y, brushSize * 0.85);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pos = getPointerPos(e);
    lastPointRef.current = pos;
    drawRainbowDotOrSegment(pos, pos);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const pos = getPointerPos(e);
    drawRainbowDotOrSegment(lastPointRef.current, pos);
    lastPointRef.current = pos;
  };

  const endStroke = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handlePrint = () => {
    playTapChime();
    window.print();
  };

  const printEntries = printScope === 'single' ? [entry] : entries;

  return (
    <>
      {/* Screen Interactive Tracing Experience */}
      <div className="no-print relative min-h-screen pb-14">
        <CelebrationOverlay active={completed} seed={confettiSeed} />

        <TopNav
          title="Tracing"
          subtitle="Trace the dotted line with your finger!"
          onHome={onHome}
          muted={muted}
          onToggleMute={onToggleMute}
        />

        <main className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 pt-1 sm:gap-5 sm:px-6">
          {/* 3 Big Mode Switch Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {MODE_TABS.map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onPointerDown={() => announceEntry(getEntries(tab.id)[0])}
                  onClick={(e) => {
                    applyMode(tab.id);
                    if (e.detail === 0) announceEntry(getEntries(tab.id)[0]);
                  }}
                  className={`kid-btn rounded-full border-4 px-5 py-2.5 font-display text-base font-bold whitespace-nowrap cursor-pointer sm:px-6 sm:text-lg ${
                    active
                      ? `${tab.color} border-white scale-105`
                      : 'border-white/80 bg-white/90 text-sky-900 shadow-[0_4px_0_#bae6fd]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Horizontal Scrollable Quick Picker */}
          <div
            dir={mode === 'alifbay' ? 'rtl' : 'ltr'}
            className="flex w-full gap-2 overflow-x-auto rounded-3xl bg-white/75 p-2 shadow-sm"
          >
            {entries.map((item, idx) => {
              const isSelected = idx === index;
              return (
                <button
                  key={`${mode}-${idx}`}
                  type="button"
                  onPointerDown={() => announceEntry(item)}
                  onClick={(e) => {
                    applyIndex(idx);
                    if (e.detail === 0) announceEntry(item);
                  }}
                  className={`shrink-0 rounded-2xl px-3.5 py-2 font-bold transition-transform cursor-pointer ${
                    item.isUrdu ? 'font-urdu-clear min-w-[52px] text-2xl' : 'font-display min-w-[46px] text-xl'
                  } ${
                    isSelected
                      ? 'scale-105 bg-violet-600 text-white shadow-sm'
                      : 'bg-white text-sky-900 hover:bg-sky-100'
                  }`}
                >
                  {item.glyph}
                </button>
              );
            })}
          </div>

          {/* Big Tracing Slate Card */}
          <section className="flex w-full flex-col items-center rounded-[2.5rem] border-[6px] border-white bg-white/95 p-4 shadow-[0_14px_38px_rgba(2,132,199,0.22)] sm:p-6">
            {/* Header row inside card: label + Hear It + Print Worksheet */}
            <div className="mb-3 flex w-full flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {entry.emoji && (
                  <span className="text-4xl sm:text-5xl" role="img" aria-label={entry.label}>
                    {entry.emoji}
                  </span>
                )}
                <div>
                  <h2
                    className={`font-bold leading-tight text-sky-950 ${
                      entry.isUrdu ? 'font-display text-2xl sm:text-3xl' : 'font-display text-2xl sm:text-3xl'
                    }`}
                  >
                    {entry.label}
                  </h2>
                  <p className={`text-sm font-bold text-sky-700 sm:text-base ${entry.isUrdu ? 'font-urdu-clear text-lg' : 'font-display'}`}>
                    {entry.sublabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onPointerDown={() => announceEntry(entry)}
                  onClick={(e) => {
                    if (e.detail === 0) announceEntry(entry);
                  }}
                  className="kid-btn inline-flex h-12 items-center gap-1.5 rounded-full bg-yellow-300 px-4 font-display text-base font-bold text-amber-950 shadow-[0_4px_0_#b45309] cursor-pointer"
                  aria-label="Hear it"
                >
                  <Volume2 className="h-5 w-5 stroke-[2.6]" />
                  <span>Hear</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playTapChime();
                    setShowPrintModal(true);
                  }}
                  className="kid-btn inline-flex h-12 items-center gap-1.5 rounded-full bg-indigo-500 px-4 font-display text-base font-bold text-white shadow-[0_4px_0_#3730a3] cursor-pointer"
                >
                  <Printer className="h-5 w-5 stroke-[2.4]" />
                  <span>Print Worksheet</span>
                </button>
              </div>
            </div>

            {/* Rainbow Canvas Area */}
            <div className="relative w-full overflow-hidden rounded-[2rem] border-4 border-dashed border-sky-300 bg-[#fefce8]/50">
              <canvas
                ref={canvasRef}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endStroke}
                onPointerCancel={endStroke}
                onPointerLeave={endStroke}
                className="block h-[310px] w-full cursor-crosshair touch-none sm:h-[380px]"
                aria-label={`Trace ${entry.label} with your finger`}
              />

              {/* Celebratory Shabash overlay badge when done */}
              {completed && (
                <div className="animate-pop-in pointer-events-none absolute top-3 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border-4 border-yellow-300 bg-emerald-500 px-5 py-2 text-white shadow-xl">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-yellow-200 bg-sky-200">
                    <JugnuMascotSvg className="h-full w-full" />
                  </div>
                  <span className="font-display text-2xl font-bold whitespace-nowrap sm:text-3xl">
                    Shabash! ⭐
                  </span>
                </div>
              )}
            </div>

            {/* Friendly rainbow progress bar */}
            <div className="mt-4 flex w-full items-center gap-3">
              <div className="h-4 flex-1 overflow-hidden rounded-full bg-sky-100">
                <div
                  className="h-full rounded-full transition-all duration-150"
                  style={{
                    width: `${progressPct}%`,
                    background:
                      'linear-gradient(90deg, #f43f5e, #fb923c, #facc15, #22c55e, #0ea5e9, #8b5cf6)',
                  }}
                />
              </div>
              <span className="font-display min-w-[46px] text-right text-base font-bold text-sky-900 tabular-nums">
                {progressPct}%
              </span>
            </div>

            {/* Big easy buttons: Prev, Clear, Next */}
            <div className="mt-5 flex w-full items-center justify-between gap-3">
              <button
                type="button"
                onPointerDown={() => {
                  const prevIdx = (index - 1 + entries.length) % entries.length;
                  announceEntry(entries[prevIdx]);
                }}
                onClick={(e) => {
                  const prevIdx = (index - 1 + entries.length) % entries.length;
                  applyIndex(prevIdx);
                  if (e.detail === 0) announceEntry(entries[prevIdx]);
                }}
                className="kid-btn flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-900 shadow-[0_5px_0_#7dd3fc] cursor-pointer sm:w-20"
                aria-label="Previous"
              >
                <ChevronLeft className="h-9 w-9 stroke-[3]" />
              </button>

              <button
                type="button"
                onClick={handleClear}
                className="kid-btn inline-flex h-16 flex-1 items-center justify-center gap-2 rounded-full bg-rose-500 px-5 font-display text-xl font-bold text-white shadow-[0_5px_0_#9f1239] cursor-pointer sm:max-w-[200px]"
              >
                <Eraser className="h-6 w-6 stroke-[2.6]" />
                <span>Clear</span>
              </button>

              <button
                type="button"
                onPointerDown={() => {
                  const nextIdx = (index + 1) % entries.length;
                  announceEntry(entries[nextIdx]);
                }}
                onClick={(e) => {
                  const nextIdx = (index + 1) % entries.length;
                  applyIndex(nextIdx);
                  if (e.detail === 0) announceEntry(entries[nextIdx]);
                }}
                className="kid-btn inline-flex h-16 flex-1 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 font-display text-xl font-bold text-white shadow-[0_5px_0_#047857] cursor-pointer sm:max-w-[200px]"
              >
                <span>Next</span>
                <ChevronRight className="h-7 w-7 stroke-[3]" />
              </button>
            </div>
          </section>
        </main>

        {/* Print Preview Modal */}
        {showPrintModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-sky-950/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label="Print Worksheet Preview"
            onClick={() => setShowPrintModal(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] border-4 border-white bg-sky-50 shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-200 bg-white px-5 py-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-sky-950">
                    Print Worksheet
                  </h3>
                  <p className="text-sm font-semibold text-sky-700">
                    Paper practice with crisp dotted lines!
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex rounded-full bg-sky-100 p-1">
                    <button
                      type="button"
                      onClick={() => setPrintScope('single')}
                      className={`rounded-full px-3.5 py-1.5 font-display text-sm font-bold cursor-pointer ${
                        printScope === 'single' ? 'bg-indigo-600 text-white' : 'text-sky-900'
                      }`}
                    >
                      This Page ({entry.glyph})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPrintScope('all')}
                      className={`rounded-full px-3.5 py-1.5 font-display text-sm font-bold cursor-pointer ${
                        printScope === 'all' ? 'bg-indigo-600 text-white' : 'text-sky-900'
                      }`}
                    >
                      All ({entries.length})
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowPrintModal(false)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-slate-800 cursor-pointer"
                    aria-label="Close print preview"
                  >
                    <X className="h-6 w-6 stroke-[2.6]" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <PrintableWorksheetSheet entry={entry} mode={mode} />
                {printScope === 'all' && entries.length > 1 && (
                  <p className="mt-4 text-center font-display text-base font-bold text-sky-800">
                    All {entries.length} dotted worksheet pages will print one per sheet!
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-sky-200 bg-white px-5 py-4">
                <button
                  type="button"
                  onClick={() => setShowPrintModal(false)}
                  className="kid-btn rounded-full bg-slate-200 px-6 py-3 font-display text-lg font-bold text-slate-800 shadow-[0_4px_0_#94a3b8] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="kid-btn inline-flex items-center gap-2 rounded-full bg-indigo-600 px-8 py-3 font-display text-xl font-bold text-white shadow-[0_5px_0_#312e81] cursor-pointer"
                >
                  <Printer className="h-6 w-6 stroke-[2.6]" />
                  <span>Print Now</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Hidden on screen, sharp black-and-white sheets on paper print */}
      <div className="print-only">
        {printEntries.map((item, idx) => (
          <PrintableWorksheetSheet
            key={`print-${mode}-${idx}`}
            entry={item}
            mode={mode}
          />
        ))}
      </div>
    </>
  );
}

function getFontSize(w: number, h: number, entry: TracingEntry): number {
  const base = Math.min(w, h);
  if (entry.isUrdu) return Math.round(base * 0.66);
  if (entry.glyph.length > 1) return Math.round(base * 0.6);
  return Math.round(base * 0.78);
}

function paintGuide(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  entry: TracingEntry
) {
  // Soft writing paper background lines
  ctx.save();
  ctx.fillStyle = '#fffdf5';
  ctx.fillRect(0, 0, w, h);

  // Subtle top, middle, and bottom guide lines
  ctx.strokeStyle = '#bae6fd';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(24, h * 0.16);
  ctx.lineTo(w - 24, h * 0.16);
  ctx.moveTo(24, h * 0.84);
  ctx.lineTo(w - 24, h * 0.84);
  ctx.stroke();

  ctx.strokeStyle = '#7dd3fc';
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(24, h * 0.5);
  ctx.lineTo(w - 24, h * 0.5);
  ctx.stroke();
  ctx.setLineDash([]);

  // Big soft dotted letter right in the center
  const fontSize = getFontSize(w, h, entry);
  const fontFamily = entry.isUrdu
    ? '"Noto Naskh Arabic", "Noto Nastaliq Urdu", sans-serif'
    : '"Fredoka", "Nunito", sans-serif';

  ctx.font = `700 ${fontSize}px ${fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const cx = w / 2;
  const cy = h / 2 + (entry.isUrdu ? -8 : 8);

  // Very gentle tinted guide shape so young eyes can follow smoothly
  ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.fillText(entry.glyph, cx, cy);

  // Crisp dotted outline around the letter
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.setLineDash([2, 14]);
  ctx.strokeText(entry.glyph, cx, cy);
  ctx.setLineDash([]);
  ctx.restore();
}
