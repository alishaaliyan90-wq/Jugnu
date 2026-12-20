import { useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, X } from 'lucide-react';
import { AnaarIcon, PatangIcon } from '../components/AnimalArt';
import { SpellingDisplay } from '../components/SpellingCard';
import { TopNav } from '../components/TopNav';
import { ALIF_BAY_ITEMS } from '../data/learningData';
import { AlifBayItem } from '../types';
import { speakWordWithSpelling } from '../utils/spelling';

interface AlifBayPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

function UrduPicture({ item, size = 'sm' }: { item: AlifBayItem; size?: 'sm' | 'lg' }) {
  if (item.customIcon === 'anaar') {
    return <AnaarIcon className={size === 'lg' ? 'h-28 w-28' : 'h-11 w-11 sm:h-12 sm:w-12'} />;
  }
  if (item.customIcon === 'patang') {
    return <PatangIcon className={size === 'lg' ? 'h-28 w-28' : 'h-11 w-11 sm:h-12 sm:w-12'} />;
  }
  return (
    <span
      className={size === 'lg' ? 'text-8xl leading-none' : 'text-3xl leading-none sm:text-4xl'}
      role="img"
      aria-label={item.english}
    >
      {item.emoji}
    </span>
  );
}

export function AlifBayPage({ onHome, muted, onToggleMute }: AlifBayPageProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selected: AlifBayItem | null = selectedIndex !== null ? ALIF_BAY_ITEMS[selectedIndex] : null;

  const announceLetter = (item: AlifBayItem) => {
    speakWordWithSpelling(item.english, item.wordRoman, item.wordUrdu, item.phrase);
  };

  return (
    <div className="min-h-screen pb-14">
      <TopNav
        title="Alif Bay · حروف تہجی"
        subtitle="Tap a letter to learn Urdu words!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
        {/* RTL order so Alif starts on the right, authentic to Urdu reading! */}
        <div
          dir="rtl"
          className="grid grid-cols-3 gap-3.5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6 lg:grid-cols-7"
        >
          {ALIF_BAY_ITEMS.map((item, idx) => (
            <button
              key={`${item.name}-${idx}`}
              type="button"
              onPointerDown={() => announceLetter(item)}
              onClick={() => setSelectedIndex(idx)}
              className={`kid-card flex min-h-[124px] flex-col items-center justify-center rounded-3xl border-4 border-white/85 p-2 text-white cursor-pointer focus-visible:outline-4 focus-visible:outline-white sm:min-h-[138px] ${item.bg} ${item.shadow}`}
              aria-label={item.phrase}
            >
              <span className="font-urdu-clear text-5xl font-bold leading-tight drop-shadow-[0_2px_0_rgba(0,0,0,0.2)] sm:text-6xl">
                {item.letter}
              </span>
              <span dir="ltr" className="mt-1 font-display text-sm font-bold text-white/95 sm:text-base">
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </main>

      {/* Big spotlight Urdu letter card */}
      {selected && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-sky-950/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={selected.phrase}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            key={selected.name}
            onClick={(e) => e.stopPropagation()}
            className={`animate-pop-in relative flex w-full max-w-md flex-col items-center rounded-[2.5rem] border-[6px] border-white p-6 text-center text-white shadow-2xl sm:p-8 ${selected.bg}`}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="kid-btn absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_4px_0_#cbd5e1] cursor-pointer"
              aria-label="Close"
            >
              <X className="h-7 w-7 stroke-[2.8]" />
            </button>

            {/* Giant clear Urdu letter */}
            <div className="font-urdu-clear mt-1 text-8xl font-bold leading-tight drop-shadow-[0_4px_0_rgba(0,0,0,0.2)] sm:text-9xl">
              {selected.letter}
            </div>

            {/* Picture badge */}
            <div className="my-3 flex h-36 w-36 items-center justify-center rounded-full bg-white shadow-inner sm:h-40 sm:w-40">
              <UrduPicture item={selected} size="lg" />
            </div>

            {/* Big Urdu word */}
            <p className="font-urdu text-4xl font-bold leading-loose drop-shadow-[0_2px_0_rgba(0,0,0,0.18)] sm:text-5xl">
              {selected.wordUrdu}
            </p>
            <p className="font-display text-2xl font-bold text-yellow-200 sm:text-3xl">
              {selected.phrase}
            </p>
            <p className="font-display text-lg font-semibold text-white/95">
              ({selected.english})
            </p>

            <SpellingDisplay
              englishWord={selected.english}
              urduRoman={selected.wordRoman}
              urduScript={selected.wordUrdu}
              darkText={false}
              onLightSurface={false}
            />

            {/* Previous / Hear Again / Next */}
            <div className="mt-6 flex w-full items-center justify-between gap-3">
              <button
                type="button"
                onPointerDown={() => {
                  const prev = (selectedIndex! - 1 + ALIF_BAY_ITEMS.length) % ALIF_BAY_ITEMS.length;
                  announceLetter(ALIF_BAY_ITEMS[prev]);
                }}
                onClick={() => setSelectedIndex((selectedIndex! - 1 + ALIF_BAY_ITEMS.length) % ALIF_BAY_ITEMS.length)}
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
                  const next = (selectedIndex! + 1) % ALIF_BAY_ITEMS.length;
                  announceLetter(ALIF_BAY_ITEMS[next]);
                }}
                onClick={() => setSelectedIndex((selectedIndex! + 1) % ALIF_BAY_ITEMS.length)}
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
