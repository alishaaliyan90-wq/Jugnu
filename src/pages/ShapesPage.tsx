import { useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, X } from 'lucide-react';
import { SpellingDisplay } from '../components/SpellingCard';
import { TopNav } from '../components/TopNav';
import { SHAPE_ITEMS, ShapeItem } from '../data/extraData';
import { speakWordWithSpelling } from '../utils/spelling';

interface ShapesPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

function ShapeSvg({ item, className = 'w-24 h-24' }: { item: ShapeItem; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={item.name}>
      {item.id === 'circle' && <circle cx="60" cy="60" r="46" fill={item.fill} stroke={item.stroke} strokeWidth="6" />}
      {item.id === 'square' && <rect x="18" y="18" width="84" height="84" rx="10" fill={item.fill} stroke={item.stroke} strokeWidth="6" />}
      {item.id === 'triangle' && <polygon points="60,14 108,100 12,100" fill={item.fill} stroke={item.stroke} strokeWidth="6" strokeLinejoin="round" />}
      {item.id === 'rectangle' && <rect x="10" y="30" width="100" height="60" rx="8" fill={item.fill} stroke={item.stroke} strokeWidth="6" />}
      {item.id === 'star' && (
        <path
          d="M60 12 L73 42 L106 46 L81 68 L88 102 L60 85 L32 102 L39 68 L14 46 L47 42 Z"
          fill={item.fill}
          stroke={item.stroke}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      )}
      {item.id === 'heart' && (
        <path
          d="M60 102 C18 76 12 42 32 26 C44 16 56 24 60 36 C64 24 76 16 88 26 C108 42 102 76 60 102 Z"
          fill={item.fill}
          stroke={item.stroke}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      )}
      {item.id === 'oval' && <ellipse cx="60" cy="60" rx="48" ry="33" fill={item.fill} stroke={item.stroke} strokeWidth="6" />}
    </svg>
  );
}

export function ShapesPage({ onHome, muted, onToggleMute }: ShapesPageProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex !== null ? SHAPE_ITEMS[selectedIndex] : null;

  const announce = (item: ShapeItem) => {
    speakWordWithSpelling(item.name, item.urduRoman, item.urduScript);
  };

  return (
    <div className="min-h-screen pb-14">
      <TopNav
        title="Shapes · اشکال"
        subtitle="Tap a shape to hear full name & spelling!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto max-w-5xl px-4 pt-3 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {SHAPE_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onPointerDown={() => announce(item)}
              onClick={() => setSelectedIndex(idx)}
              className={`kid-card flex flex-col items-center rounded-[2.25rem] border-[5px] border-white p-5 text-center cursor-pointer ${item.bg} ${item.shadow}`}
            >
              <ShapeSvg item={item} className="mb-2 h-24 w-24 sm:h-28 sm:w-28" />
              <span className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                {item.name}
              </span>
              <span className="font-urdu-clear text-xl font-bold text-sky-900">
                {item.urduScript}
              </span>
              <span className="font-display text-sm font-bold text-slate-700">
                {item.urduRoman}
              </span>
            </button>
          ))}
        </div>
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-sky-950/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            key={selected.id}
            onClick={(e) => e.stopPropagation()}
            className={`animate-pop-in relative flex max-h-[92vh] w-full max-w-md flex-col items-center overflow-y-auto rounded-[2.5rem] border-[6px] border-white p-6 text-center shadow-2xl sm:p-7 ${selected.bg}`}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="kid-btn absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_4px_0_#cbd5e1] cursor-pointer"
              aria-label="Close"
            >
              <X className="h-7 w-7 stroke-[2.8]" />
            </button>

            <ShapeSvg item={selected} className="my-2 h-36 w-36 sm:h-44 sm:w-44" />
            <h2 className="font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              {selected.name}
            </h2>
            <p className="mt-1 flex flex-wrap items-center justify-center gap-2 text-sky-950">
              <span className="font-urdu text-3xl font-bold sm:text-4xl">{selected.urduScript}</span>
              <span className="font-display text-xl font-bold text-slate-700 sm:text-2xl">
                ({selected.urduRoman})
              </span>
            </p>

            <SpellingDisplay
              englishWord={selected.name}
              urduRoman={selected.urduRoman}
              urduScript={selected.urduScript}
            />

            <p className="mt-2 font-display text-lg font-bold text-sky-800">
              Like a {selected.example} {selected.exampleEmoji}
            </p>

            <div className="mt-5 flex w-full items-center justify-between gap-3">
              <button
                type="button"
                onPointerDown={() => {
                  const prev = (selectedIndex! - 1 + SHAPE_ITEMS.length) % SHAPE_ITEMS.length;
                  announce(SHAPE_ITEMS[prev]);
                }}
                onClick={() => setSelectedIndex((selectedIndex! - 1 + SHAPE_ITEMS.length) % SHAPE_ITEMS.length)}
                className="kid-btn flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_5px_0_#cbd5e1] cursor-pointer"
                aria-label="Previous"
              >
                <ChevronLeft className="h-9 w-9 stroke-[3]" />
              </button>

              <button
                type="button"
                onPointerDown={() => announce(selected)}
                onClick={(e) => { if (e.detail === 0) announce(selected); }}
                className="kid-btn flex h-16 flex-1 items-center justify-center gap-2 rounded-full bg-amber-400 px-5 font-display text-xl font-bold text-amber-950 shadow-[0_5px_0_#b45309] cursor-pointer"
              >
                <Volume2 className="h-7 w-7 stroke-[2.8]" />
                <span>Hear It</span>
              </button>

              <button
                type="button"
                onPointerDown={() => {
                  const next = (selectedIndex! + 1) % SHAPE_ITEMS.length;
                  announce(SHAPE_ITEMS[next]);
                }}
                onClick={() => setSelectedIndex((selectedIndex! + 1) % SHAPE_ITEMS.length)}
                className="kid-btn flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_5px_0_#cbd5e1] cursor-pointer"
                aria-label="Next"
              >
                <ChevronRight className="h-9 w-9 stroke-[3]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
