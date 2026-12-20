import { useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, X } from 'lucide-react';
import { AnimalArt } from '../components/AnimalArt';
import { SpellingDisplay } from '../components/SpellingCard';
import { TopNav } from '../components/TopNav';
import { ANIMAL_ITEMS } from '../data/learningData';
import { AnimalItem } from '../types';
import { speakWordWithSpelling } from '../utils/spelling';

interface AnimalsPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export function AnimalsPage({ onHome, muted, onToggleMute }: AnimalsPageProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected: AnimalItem | null = selectedIndex !== null ? ANIMAL_ITEMS[selectedIndex] : null;

  const announceAnimal = (item: AnimalItem) => {
    speakWordWithSpelling(item.name, item.urduRoman, item.urduScript);
  };

  const openAnimal = (idx: number) => {
    setSelectedIndex(idx);
    announceAnimal(ANIMAL_ITEMS[idx]);
  };

  const goStep = (delta: number) => {
    if (selectedIndex === null) return;
    const nextIdx = (selectedIndex + delta + ANIMAL_ITEMS.length) % ANIMAL_ITEMS.length;
    setSelectedIndex(nextIdx);
    announceAnimal(ANIMAL_ITEMS[nextIdx]);
  };

  return (
    <div className="min-h-screen pb-14">
      <TopNav
        title="Animals · جانور"
        subtitle="Tap an animal to hear English & Urdu spelling!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto max-w-5xl px-4 pt-3 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {ANIMAL_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onPointerDown={() => announceAnimal(item)}
              onClick={() => setSelectedIndex(idx)}
              className={`kid-card flex flex-col items-center rounded-[2.25rem] border-[5px] border-white p-4 text-center cursor-pointer focus-visible:outline-4 focus-visible:outline-white sm:p-5 ${item.bg} ${item.shadow}`}
              aria-label={`${item.name}, ${item.urduRoman}`}
            >
              <div className="mb-2 flex h-28 w-28 items-center justify-center rounded-full bg-white/80 p-2 sm:h-32 sm:w-32">
                <AnimalArt id={item.id} className="h-full w-full" />
              </div>
              <span className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                {item.name}
              </span>
              <span className="font-urdu-clear text-2xl font-bold text-sky-900 sm:text-3xl">
                {item.urduScript}
              </span>
              <span className="font-display text-base font-semibold text-slate-700">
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
          aria-label={`${selected.name}, ${selected.urduRoman}`}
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

            <div className="my-2 flex h-36 w-36 items-center justify-center rounded-full bg-white p-3 shadow-inner sm:h-44 sm:w-44">
              <AnimalArt id={selected.id} className="h-full w-full" />
            </div>

            <h2 className="font-display mt-1 text-4xl font-bold text-slate-900 sm:text-5xl">
              {selected.name}
            </h2>
            <div className="mt-1 flex items-center justify-center gap-3 text-sky-950">
              <span className="font-urdu text-3xl font-bold sm:text-4xl">
                {selected.urduScript}
              </span>
              <span className="font-display text-2xl font-bold text-slate-700">
                ({selected.urduRoman})
              </span>
            </div>

            <SpellingDisplay
              englishWord={selected.name}
              urduRoman={selected.urduRoman}
              urduScript={selected.urduScript}
            />

            <p className="mt-2 font-display text-lg font-bold text-amber-800">
              “{selected.sound}”
            </p>

            <div className="mt-4 flex w-full items-center justify-between gap-3">
              <button
                type="button"
                onPointerDown={() => {
                  const prev = (selectedIndex! - 1 + ANIMAL_ITEMS.length) % ANIMAL_ITEMS.length;
                  announceAnimal(ANIMAL_ITEMS[prev]);
                }}
                onClick={() => setSelectedIndex((selectedIndex! - 1 + ANIMAL_ITEMS.length) % ANIMAL_ITEMS.length)}
                className="kid-btn flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_5px_0_#cbd5e1] cursor-pointer"
                aria-label="Previous animal"
              >
                <ChevronLeft className="h-9 w-9 stroke-[3]" />
              </button>

              <button
                type="button"
                onPointerDown={() => announceAnimal(selected)}
                onClick={(e) => { if (e.detail === 0) announceAnimal(selected); }}
                className="kid-btn flex h-16 flex-1 items-center justify-center gap-2 rounded-full bg-amber-400 px-5 font-display text-xl font-bold text-amber-950 shadow-[0_5px_0_#b45309] cursor-pointer"
              >
                <Volume2 className="h-7 w-7 stroke-[2.8]" />
                <span>Hear It</span>
              </button>

              <button
                type="button"
                onPointerDown={() => {
                  const next = (selectedIndex! + 1) % ANIMAL_ITEMS.length;
                  announceAnimal(ANIMAL_ITEMS[next]);
                }}
                onClick={() => setSelectedIndex((selectedIndex! + 1) % ANIMAL_ITEMS.length)}
                className="kid-btn flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_5px_0_#cbd5e1] cursor-pointer"
                aria-label="Next animal"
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
