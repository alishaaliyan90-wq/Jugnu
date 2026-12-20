import { useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, X } from 'lucide-react';
import { SpellingDisplay } from '../components/SpellingCard';
import { TopNav } from '../components/TopNav';
import { FRUIT_ITEMS, ProduceItem, VEGETABLE_ITEMS } from '../data/extraData';
import { playTapChime } from '../utils/speech';
import { speakWordWithSpelling } from '../utils/spelling';

interface FruitsVeggiesPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export function FruitsVeggiesPage({ onHome, muted, onToggleMute }: FruitsVeggiesPageProps) {
  const [tab, setTab] = useState<'fruits' | 'vegetables'>('fruits');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items = tab === 'fruits' ? FRUIT_ITEMS : VEGETABLE_ITEMS;
  const selected = selectedIndex !== null ? items[selectedIndex] : null;

  const announce = (item: ProduceItem) => {
    speakWordWithSpelling(item.name, item.urduRoman, item.urduScript);
  };

  return (
    <div className="min-h-screen pb-14">
      <TopNav
        title="Fruits & Vegetables"
        subtitle="Tap to hear English & Urdu spelling!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-4 pt-2 sm:px-6">
        <div className="flex items-center gap-2 rounded-full bg-white/85 p-1.5 shadow-sm">
          <button
            type="button"
            onClick={() => {
              setTab('fruits');
              setSelectedIndex(null);
              playTapChime();
            }}
            className={`rounded-full px-6 py-2.5 font-display text-lg font-bold cursor-pointer ${
              tab === 'fruits' ? 'bg-rose-500 text-white shadow-sm' : 'text-sky-900'
            }`}
          >
            🍎 Fruits · پھل
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('vegetables');
              setSelectedIndex(null);
              playTapChime();
            }}
            className={`rounded-full px-6 py-2.5 font-display text-lg font-bold cursor-pointer ${
              tab === 'vegetables' ? 'bg-emerald-500 text-white shadow-sm' : 'text-sky-900'
            }`}
          >
            🥕 Vegetables · سبزیاں
          </button>
        </div>

        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onPointerDown={() => announce(item)}
              onClick={() => setSelectedIndex(idx)}
              className={`kid-card flex flex-col items-center rounded-[2.25rem] border-[5px] border-white p-5 text-center cursor-pointer ${item.bg} ${item.shadow}`}
            >
              <span className="mb-2 text-7xl sm:text-8xl" aria-hidden="true">
                {item.emoji}
              </span>
              <span className="font-display text-2xl font-bold text-slate-900">
                {item.name}
              </span>
              <span className="font-urdu-clear text-xl font-bold text-sky-900">
                {item.urduScript}
              </span>
              <span className="font-display text-sm font-semibold text-slate-600">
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

            <span className="my-2 text-8xl" role="img" aria-label={selected.name}>
              {selected.emoji}
            </span>
            <h2 className="font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              {selected.name}
            </h2>
            <p className="mt-1 flex items-center gap-3 text-sky-950">
              <span className="font-urdu text-3xl font-bold sm:text-4xl">{selected.urduScript}</span>
              <span className="font-display text-2xl font-bold text-slate-700">({selected.urduRoman})</span>
            </p>

            <SpellingDisplay
              englishWord={selected.name}
              urduRoman={selected.urduRoman}
              urduScript={selected.urduScript}
            />

            <p className="mt-2 font-display text-base font-bold text-slate-700">{selected.fact}</p>

            <div className="mt-5 flex w-full items-center justify-between gap-3">
              <button
                type="button"
                onPointerDown={() => {
                  const prev = (selectedIndex! - 1 + items.length) % items.length;
                  announce(items[prev]);
                }}
                onClick={() => setSelectedIndex((selectedIndex! - 1 + items.length) % items.length)}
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
                  const next = (selectedIndex! + 1) % items.length;
                  announce(items[next]);
                }}
                onClick={() => setSelectedIndex((selectedIndex! + 1) % items.length)}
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
