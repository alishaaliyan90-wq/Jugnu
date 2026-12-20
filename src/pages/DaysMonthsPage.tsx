import { useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { SpellingDisplay } from '../components/SpellingCard';
import { TopNav } from '../components/TopNav';
import { DAY_ITEMS, MONTH_ITEMS } from '../data/extraData';
import { playTapChime, speakSequence } from '../utils/speech';
import { speakWordWithSpelling } from '../utils/spelling';

interface DaysMonthsPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

interface ActiveDM {
  name: string;
  urduRoman: string;
  urduScript: string;
  badge: string;
  emoji?: string;
  bg: string;
}

export function DaysMonthsPage({ onHome, muted, onToggleMute }: DaysMonthsPageProps) {
  const [tab, setTab] = useState<'days' | 'months'>('days');
  const [active, setActive] = useState<ActiveDM | null>(null);

  const openItem = (item: ActiveDM) => {
    setActive(item);
    speakWordWithSpelling(item.name, item.urduRoman, item.urduScript);
  };

  const readAll = () => {
    playTapChime();
    if (tab === 'days') {
      speakSequence(DAY_ITEMS.map((d) => ({ text: d.name, lang: 'en-US', rate: 0.82 })));
    } else {
      speakSequence(MONTH_ITEMS.map((m) => ({ text: m.name, lang: 'en-US', rate: 0.82 })));
    }
  };

  return (
    <div className="min-h-screen pb-14">
      <TopNav
        title="Days & Months"
        subtitle="Tap any card to hear English & Urdu spelling!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-4 pt-2 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-white/85 p-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => {
                setTab('days');
                playTapChime();
              }}
              className={`rounded-full px-6 py-2.5 font-display text-lg font-bold cursor-pointer ${
                tab === 'days' ? 'bg-sky-500 text-white shadow-sm' : 'text-sky-900'
              }`}
            >
              7 Days
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('months');
                playTapChime();
              }}
              className={`rounded-full px-6 py-2.5 font-display text-lg font-bold cursor-pointer ${
                tab === 'months' ? 'bg-violet-500 text-white shadow-sm' : 'text-sky-900'
              }`}
            >
              12 Months
            </button>
          </div>

            <button
              type="button"
              onPointerDown={() => {
                if (tab === 'days') {
                  speakSequence(DAY_ITEMS.map((d) => ({ text: d.name, lang: 'en-US', rate: 0.85 })));
                } else {
                  speakSequence(MONTH_ITEMS.map((m) => ({ text: m.name, lang: 'en-US', rate: 0.85 })));
                }
              }}
              onClick={(e) => { if (e.detail === 0) readAll(); }}
              className="kid-btn inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-3 font-display text-lg font-bold text-amber-950 shadow-[0_4px_0_#b45309] cursor-pointer"
            >
              <Volume2 className="h-6 w-6" />
              <span>Read All</span>
            </button>
          </div>

          {tab === 'days' ? (
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DAY_ITEMS.map((day, idx) => (
                <button
                  key={day.name}
                  type="button"
                  onPointerDown={() => speakWordWithSpelling(day.name, day.urduRoman, day.urduScript)}
                  onClick={() =>
                    setActive({
                      name: day.name,
                      urduRoman: day.urduRoman,
                      urduScript: day.urduScript,
                      badge: `Day ${idx + 1}`,
                      bg: day.bg,
                    })
                  }
                  className={`kid-card flex min-h-[126px] items-center justify-between gap-4 rounded-[2rem] border-[5px] border-white p-5 text-left text-white cursor-pointer ${day.bg} ${day.shadow}`}
                >
                <div>
                  <p className="font-display text-sm font-bold text-white/85">Day {idx + 1}</p>
                  <p className="font-display text-3xl font-bold">{day.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-urdu-clear text-3xl font-bold">{day.urduScript}</p>
                  <p className="font-display text-sm font-bold text-white/90">{day.urduRoman}</p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {MONTH_ITEMS.map((month) => (
              <button
                key={month.name}
                type="button"
                onPointerDown={() => speakWordWithSpelling(month.name, month.urduRoman, month.urduScript)}
                onClick={() =>
                  setActive({
                    name: month.name,
                    urduRoman: month.urduRoman,
                    urduScript: month.urduScript,
                    badge: `Month ${month.num}`,
                    emoji: month.emoji,
                    bg: month.bg,
                  })
                }
                className={`kid-card flex min-h-[146px] flex-col items-center justify-center rounded-[2rem] border-[5px] border-white p-4 text-center text-white cursor-pointer ${month.bg} ${month.shadow}`}
              >
                <span className="mb-1 text-5xl" aria-hidden="true">
                  {month.emoji}
                </span>
                <span className="font-display text-2xl font-bold leading-tight">{month.name}</span>
                <span className="font-urdu-clear text-lg font-bold text-white/95">
                  {month.urduScript}
                </span>
              </button>
            ))}
          </div>
        )}
      </main>

      {active && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-sky-950/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`animate-pop-in relative flex w-full max-w-md flex-col items-center rounded-[2.5rem] border-[6px] border-white p-7 text-center text-white shadow-2xl ${active.bg}`}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="kid-btn absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_4px_0_#cbd5e1] cursor-pointer"
              aria-label="Close"
            >
              <X className="h-7 w-7 stroke-[2.8]" />
            </button>

            {active.emoji && <span className="mb-2 text-7xl">{active.emoji}</span>}
            <p className="font-display text-sm font-bold text-white/90">{active.badge}</p>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">{active.name}</h2>
            <p className="mt-1 flex items-center gap-2 text-white">
              <span className="font-urdu text-3xl font-bold sm:text-4xl">{active.urduScript}</span>
              <span className="font-display text-xl font-bold">({active.urduRoman})</span>
            </p>

            <SpellingDisplay
              englishWord={active.name}
              urduRoman={active.urduRoman}
              urduScript={active.urduScript}
              darkText={false}
              onLightSurface={false}
            />

            <button
              type="button"
              onPointerDown={() => speakWordWithSpelling(active.name, active.urduRoman, active.urduScript)}
              onClick={(e) => { if (e.detail === 0) speakWordWithSpelling(active.name, active.urduRoman, active.urduScript); }}
              className="kid-btn mt-5 inline-flex h-16 items-center gap-2 rounded-full bg-yellow-300 px-8 font-display text-xl font-bold text-amber-950 shadow-[0_5px_0_#b45309] cursor-pointer"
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
