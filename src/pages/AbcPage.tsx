import { useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, X } from 'lucide-react';
import { SpellingDisplay } from '../components/SpellingCard';
import { TopNav } from '../components/TopNav';
import { ABC_ITEMS } from '../data/learningData';
import { AbcItem } from '../types';
import { speakWordWithSpelling } from '../utils/spelling';

interface AbcPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export function AbcPage({ onHome, muted, onToggleMute }: AbcPageProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected: AbcItem | null = selectedIndex !== null ? ABC_ITEMS[selectedIndex] : null;

  const announceLetter = (item: AbcItem) => {
    speakWordWithSpelling(item.word, item.urduRoman, item.urduScript, `${item.letter} for`);
  };

  const openLetter = (idx: number) => {
    setSelectedIndex(idx);
    announceLetter(ABC_ITEMS[idx]);
  };

  const goStep = (delta: number) => {
    if (selectedIndex === null) return;
    const nextIdx = (selectedIndex + delta + ABC_ITEMS.length) % ABC_ITEMS.length;
    setSelectedIndex(nextIdx);
    announceLetter(ABC_ITEMS[nextIdx]);
  };

  return (
    <div className="min-h-screen pb-14">
      <TopNav
        title="ABC Letters"
        subtitle="Tap a letter to hear English & Urdu spelling!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
        <div className="grid grid-cols-3 gap-3.5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6 lg:grid-cols-7">
          {ABC_ITEMS.map((item, idx) => (
            <button
              key={item.letter}
              type="button"
              onPointerDown={() => announceLetter(item)}
              onClick={() => setSelectedIndex(idx)}
              className={`kid-card flex aspect-square flex-col items-center justify-center rounded-3xl border-4 border-white/80 p-2 cursor-pointer focus-visible:outline-4 focus-visible:outline-white ${item.bg} ${item.shadow} ${item.text}`}
              aria-label={`${item.letter} for ${item.word}`}
            >
              <span className="font-display text-5xl font-bold leading-none drop-shadow-[0_2px_0_rgba(0,0,0,0.16)] sm:text-6xl">
                {item.letter}
              </span>
              <span className="mt-1 text-2xl sm:text-3xl" aria-hidden="true">
                {item.emoji}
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
          aria-label={`${selected.letter} for ${selected.word}`}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            key={selected.letter}
            onClick={(e) => e.stopPropagation()}
            className={`animate-pop-in relative flex max-h-[92vh] w-full max-w-md flex-col items-center overflow-y-auto rounded-[2.5rem] border-[6px] border-white p-6 text-center shadow-2xl sm:p-7 ${selected.bg} ${selected.text}`}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="kid-btn absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_4px_0_#cbd5e1] cursor-pointer"
              aria-label="Close"
            >
              <X className="h-7 w-7 stroke-[2.8]" />
            </button>

            <div className="font-display mt-1 flex items-baseline gap-3 text-6xl font-bold leading-none drop-shadow-[0_4px_0_rgba(0,0,0,0.18)] sm:text-7xl">
              <span>{selected.letter}</span>
              <span className="text-5xl opacity-90 sm:text-6xl">{selected.lower}</span>
            </div>

            <div className="my-3 flex h-28 w-28 items-center justify-center rounded-full bg-white/95 text-7xl shadow-inner sm:h-32 sm:w-32">
              <span role="img" aria-label={selected.word}>
                {selected.emoji}
              </span>
            </div>

            <p className="font-display text-3xl font-bold sm:text-4xl">
              {selected.letter} for {selected.word}
            </p>
            <p className="mt-1 flex items-center justify-center gap-2 text-xl font-bold opacity-95">
              <span className="font-urdu-clear text-2xl">{selected.urduScript}</span>
              <span className="font-display">({selected.urduRoman})</span>
            </p>

            <SpellingDisplay
              englishWord={selected.word}
              urduRoman={selected.urduRoman}
              urduScript={selected.urduScript}
              darkText={selected.text === 'text-amber-950'}
              onLightSurface={false}
            />

            <div className="mt-5 flex w-full items-center justify-between gap-3">
              <button
                type="button"
                onPointerDown={() => {
                  const prev = (selectedIndex! - 1 + ABC_ITEMS.length) % ABC_ITEMS.length;
                  announceLetter(ABC_ITEMS[prev]);
                }}
                onClick={() => setSelectedIndex((selectedIndex! - 1 + ABC_ITEMS.length) % ABC_ITEMS.length)}
                className="kid-btn flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_5px_0_#cbd5e1] cursor-pointer"
                aria-label="Previous letter"
              >
                <ChevronLeft className="h-9 w-9 stroke-[3]" />
              </button>

              <button
                type="button"
                onPointerDown={() => announceLetter(selected)}
                onClick={(e) => { if (e.detail === 0) announceLetter(selected); }}
                className="kid-btn flex h-16 flex-1 items-center justify-center gap-2 rounded-full bg-yellow-300 px-5 font-display text-xl font-bold text-amber-950 shadow-[0_5px_0_#b45309] cursor-pointer"
              >
                <Volume2 className="h-7 w-7 stroke-[2.8]" />
                <span>Hear It</span>
              </button>

              <button
                type="button"
                onPointerDown={() => {
                  const next = (selectedIndex! + 1) % ABC_ITEMS.length;
                  announceLetter(ABC_ITEMS[next]);
                }}
                onClick={() => setSelectedIndex((selectedIndex! + 1) % ABC_ITEMS.length)}
                className="kid-btn flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_5px_0_#cbd5e1] cursor-pointer"
                aria-label="Next letter"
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
