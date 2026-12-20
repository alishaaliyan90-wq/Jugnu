import { useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { SpellingDisplay } from '../components/SpellingCard';
import { TopNav } from '../components/TopNav';
import { SEASON_ITEMS, SeasonItem } from '../data/extraData';
import { speakWordWithSpelling } from '../utils/spelling';

interface SeasonsPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export function SeasonsPage({ onHome, muted, onToggleMute }: SeasonsPageProps) {
  const [selected, setSelected] = useState<SeasonItem | null>(null);

  const announce = (item: SeasonItem) => {
    speakWordWithSpelling(item.name, item.urduRoman, item.urduScript);
  };

  return (
    <div className="min-h-screen pb-14">
      <TopNav
        title="Seasons · موسم"
        subtitle="Tap a season to hear English & Urdu spelling!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto max-w-5xl px-4 pt-3 sm:px-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7">
          {SEASON_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onPointerDown={() => announce(item)}
              onClick={() => setSelected(item)}
              className={`kid-card flex min-h-[210px] flex-col items-center justify-center rounded-[2.5rem] border-[6px] border-white p-6 text-center text-white cursor-pointer ${item.bg} ${item.shadow}`}
            >
              <span className="mb-2 text-7xl sm:text-8xl" aria-hidden="true">
                {item.emoji}
              </span>
              <span className="font-display text-4xl font-bold">{item.name}</span>
              <span className="mt-1 flex items-center gap-2">
                <span className="font-urdu-clear text-3xl font-bold">{item.urduScript}</span>
                <span className="font-display text-xl font-bold text-white/90">({item.urduRoman})</span>
              </span>
              <span className="mt-2 text-2xl tracking-widest" aria-hidden="true">
                {item.decor}
              </span>
            </button>
          ))}
        </div>
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-sky-950/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`animate-pop-in relative flex max-h-[92vh] w-full max-w-md flex-col items-center overflow-y-auto rounded-[2.5rem] border-[6px] border-white p-6 text-center shadow-2xl sm:p-7 ${selected.panelBg}`}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="kid-btn absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_4px_0_#cbd5e1] cursor-pointer"
              aria-label="Close"
            >
              <X className="h-7 w-7 stroke-[2.8]" />
            </button>

            <span className="text-7xl sm:text-8xl" role="img" aria-label={selected.name}>
              {selected.emoji}
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold text-slate-900 sm:text-5xl">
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

            <p className="mt-2 font-display text-lg font-bold text-sky-900">
              {selected.description}
            </p>

            <button
              type="button"
              onPointerDown={() => announce(selected)}
              onClick={(e) => { if (e.detail === 0) announce(selected); }}
              className="kid-btn mt-5 inline-flex h-16 items-center gap-2 rounded-full bg-amber-400 px-8 font-display text-xl font-bold text-amber-950 shadow-[0_5px_0_#b45309] cursor-pointer"
            >
              <Volume2 className="h-7 w-7 stroke-[2.8]" />
              <span>Hear Again</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
