import { TopNav } from '../components/TopNav';
import { OPPOSITE_PAIRS, OppositePair } from '../data/extraData';
import { getEnglishSpelling, getUrduSpelling, speakWordWithSpelling } from '../utils/spelling';
import { speakLines } from '../utils/speech';

interface OppositesPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export function OppositesPage({ onHome, muted, onToggleMute }: OppositesPageProps) {
  const speakPair = (pair: OppositePair) => {
    const lEn = getEnglishSpelling(pair.left.word).spoken;
    const lUr = getUrduSpelling(pair.left.urduScript);
    const rEn = getEnglishSpelling(pair.right.word).spoken;
    const rUr = getUrduSpelling(pair.right.urduScript);
    speakLines([
      { text: pair.left.word, lang: 'en-GB', rate: 0.8, pitch: 1.15, pauseAfterMs: 140 },
      { text: lEn, lang: 'en-GB', rate: 0.8, pitch: 1.15, pauseAfterMs: 200 },
      { text: pair.left.urduRoman, urduScript: pair.left.urduScript, lang: 'ur-PK', rate: 0.8, pitch: 1.15, pauseAfterMs: 140 },
      { text: lUr.namesSpoken, urduScript: lUr.letters.join('، '), lang: 'ur-PK', rate: 0.8, pitch: 1.15, pauseAfterMs: 240 },
      { text: pair.right.word, lang: 'en-GB', rate: 0.8, pitch: 1.15, pauseAfterMs: 140 },
      { text: rEn, lang: 'en-GB', rate: 0.8, pitch: 1.15, pauseAfterMs: 200 },
      { text: pair.right.urduRoman, urduScript: pair.right.urduScript, lang: 'ur-PK', rate: 0.8, pitch: 1.15, pauseAfterMs: 140 },
      { text: rUr.namesSpoken, urduScript: rUr.letters.join('، '), lang: 'ur-PK', rate: 0.8, pitch: 1.15 },
    ]);
  };

  return (
    <div className="min-h-screen pb-14">
      <TopNav
        title="Opposite Words"
        subtitle="Tap a word to hear English & Urdu spelling!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto max-w-5xl px-4 pt-3 sm:px-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {OPPOSITE_PAIRS.map((pair) => (
            <div
              key={pair.id}
              className="flex flex-col gap-3 rounded-[2.25rem] border-[5px] border-white bg-white/88 p-4 shadow-[0_10px_28px_rgba(2,132,199,0.16)]"
            >
              <div className="grid grid-cols-2 gap-3">
                {[pair.left, pair.right].map((side) => {
                  const enSpell = getEnglishSpelling(side.word).display;
                  const urSpell = getUrduSpelling(side.urduScript).glyphDisplay;
                  return (
                    <button
                      key={side.word}
                      type="button"
                      onPointerDown={() =>
                        speakWordWithSpelling(side.word, side.urduRoman, side.urduScript)
                      }
                      onClick={(e) => {
                        if (e.detail === 0) speakWordWithSpelling(side.word, side.urduRoman, side.urduScript);
                      }}
                      className={`kid-btn flex min-h-[168px] flex-col items-center justify-center rounded-3xl p-3 text-center cursor-pointer ${side.color}`}
                    >
                      <span className="text-4xl sm:text-5xl" aria-hidden="true">
                        {side.emoji}
                      </span>
                      <span className="mt-1 font-display text-2xl font-bold leading-tight">
                        {side.word}
                      </span>
                      <span className="font-display text-xs font-bold tracking-wider opacity-90">
                        {enSpell}
                      </span>
                      <span className="font-urdu-clear mt-0.5 text-xl font-bold opacity-95">
                        {side.urduScript}
                      </span>
                      <span dir="rtl" className="font-urdu-clear text-xs font-bold opacity-90">
                        {urSpell}
                      </span>
                      <span className="font-display text-xs font-bold opacity-90">
                        {side.urduRoman}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onPointerDown={() => speakPair(pair)}
                onClick={(e) => { if (e.detail === 0) speakPair(pair); }}
                className="kid-btn mx-auto rounded-full bg-sky-100 px-5 py-1.5 font-display text-base font-bold text-sky-900 shadow-[0_3px_0_#7dd3fc] cursor-pointer"
              >
                {pair.left.word} ↔ {pair.right.word}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
