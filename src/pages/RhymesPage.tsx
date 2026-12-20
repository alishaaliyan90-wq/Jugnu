import { useState } from 'react';
import { Play, Square, Volume2, X } from 'lucide-react';
import { TopNav } from '../components/TopNav';
import { RHYME_ITEMS, RhymeItem } from '../data/extraData';
import { speakSequence, speakText, stopSpeaking } from '../utils/speech';

interface RhymesPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export function RhymesPage({ onHome, muted, onToggleMute }: RhymesPageProps) {
  const [activeRhyme, setActiveRhyme] = useState<RhymeItem | null>(null);
  const [playing, setPlaying] = useState(false);

  const playFullRhyme = (rhyme: RhymeItem) => {
    setPlaying(true);
    const isUrdu = rhyme.lang === 'Urdu';
    const spokenLines = rhyme.romanLines ?? rhyme.lines;
    speakSequence(
      spokenLines.map((line, idx) => ({
        text: line,
        urduScript: isUrdu ? rhyme.lines[idx] : undefined,
        lang: isUrdu ? 'ur-PK' : 'en-GB',
        rate: 0.8,
        pitch: 1.15,
        pauseAfterMs: 240,
      }))
    );
  };

  const stopRhyme = () => {
    stopSpeaking();
    setPlaying(false);
  };

  const closeModal = () => {
    stopRhyme();
    setActiveRhyme(null);
  };

  return (
    <div className="min-h-screen pb-14">
      <TopNav
        title="Rhymes · نظمیں"
        subtitle="Tap a rhyme to listen and sing along!"
        onHome={() => {
          stopRhyme();
          onHome();
        }}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto max-w-5xl px-4 pt-3 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {RHYME_ITEMS.map((rhyme) => (
            <button
              key={rhyme.id}
              type="button"
              onPointerDown={() => playFullRhyme(rhyme)}
              onClick={(e) => {
                setActiveRhyme(rhyme);
                if (e.detail === 0) playFullRhyme(rhyme);
              }}
              className={`kid-card flex min-h-[168px] flex-col items-center justify-center rounded-[2.25rem] border-[5px] border-white p-5 text-center text-white cursor-pointer ${rhyme.bg} ${rhyme.shadow}`}
            >
              <span className="mb-2 text-6xl" aria-hidden="true">
                {rhyme.emoji}
              </span>
              <span className="font-display text-2xl font-bold leading-tight sm:text-3xl">
                {rhyme.title}
              </span>
              <span className="mt-1 font-display text-sm font-bold text-white/90">
                {rhyme.lang}
              </span>
            </button>
          ))}
        </div>
      </main>

      {activeRhyme && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-sky-950/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={closeModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`animate-pop-in relative flex max-h-[90vh] w-full max-w-lg flex-col items-center overflow-y-auto rounded-[2.5rem] border-[6px] border-white p-6 text-center text-white shadow-2xl sm:p-8 ${activeRhyme.bg}`}
          >
            <button
              type="button"
              onClick={closeModal}
              className="kid-btn absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_4px_0_#cbd5e1] cursor-pointer"
              aria-label="Close"
            >
              <X className="h-7 w-7 stroke-[2.8]" />
            </button>

            <span className="text-6xl" aria-hidden="true">
              {activeRhyme.emoji}
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
              {activeRhyme.title}
            </h2>

            <div className="mt-5 flex w-full flex-col gap-2.5 rounded-3xl bg-white/18 p-4">
              {activeRhyme.lines.map((line, idx) => {
                const spokenLine = activeRhyme.romanLines ? activeRhyme.romanLines[idx] : line;
                return (
                  <button
                    key={idx}
                    type="button"
                    onPointerDown={() =>
                      speakText(
                        spokenLine,
                        activeRhyme.lang === 'Urdu' ? 'ur-PK' : 'en-GB',
                        0.8,
                        activeRhyme.lang === 'Urdu' ? line : undefined
                      )
                    }
                    onClick={(e) => {
                      if (e.detail === 0) {
                        speakText(
                          spokenLine,
                          activeRhyme.lang === 'Urdu' ? 'ur-PK' : 'en-GB',
                          0.8,
                          activeRhyme.lang === 'Urdu' ? line : undefined
                        );
                      }
                    }}
                    className={`rounded-2xl px-3 py-2 text-center transition-colors hover:bg-white/25 cursor-pointer ${
                      activeRhyme.lang === 'Urdu'
                        ? 'font-urdu text-2xl sm:text-3xl'
                        : 'font-display text-xl font-semibold sm:text-2xl'
                    }`}
                  >
                    {line}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onPointerDown={() => playFullRhyme(activeRhyme)}
                onClick={(e) => {
                  if (e.detail === 0) playFullRhyme(activeRhyme);
                }}
                className="kid-btn inline-flex min-h-[58px] items-center gap-2 rounded-full bg-yellow-300 px-7 font-display text-xl font-bold text-amber-950 shadow-[0_5px_0_#b45309] cursor-pointer"
              >
                {playing ? <Volume2 className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                <span>Sing Again</span>
              </button>
              <button
                type="button"
                onClick={stopRhyme}
                className="kid-btn inline-flex min-h-[58px] items-center gap-2 rounded-full bg-white px-6 font-display text-xl font-bold text-slate-900 shadow-[0_5px_0_#cbd5e1] cursor-pointer"
              >
                <Square className="h-5 w-5 fill-slate-900" />
                <span>Stop</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
