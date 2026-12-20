import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { CelebrationOverlay } from '../components/CelebrationOverlay';
import { SpellingDisplay } from '../components/SpellingCard';
import { TopNav } from '../components/TopNav';
import { NUMBER_ITEMS } from '../data/learningData';
import { NumberItem } from '../types';
import { playCountPop, playSuccessChime, playTapChime, speakSweetPraise, speakText } from '../utils/speech';
import { speakWordWithSpelling } from '../utils/spelling';

interface NumbersPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

const BALLOON_COLORS = [
  '#F43F5E',
  '#38BDF8',
  '#FACC15',
  '#34D399',
  '#A78BFA',
  '#FB923C',
  '#F472B6',
  '#2DD4BF',
  '#60A5FA',
  '#FB7185',
];

function BalloonSvg({ color, index }: { color: string; index: number }) {
  return (
    <svg viewBox="0 0 64 90" className="h-20 w-14 sm:h-24 sm:w-[68px]" aria-hidden="true">
      <path d="M32 60 Q28 72 34 86" stroke="#475569" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <polygon points="27,59 37,59 32,65" fill={color} />
      <ellipse cx="32" cy="33" rx="24" ry="28" fill={color} stroke="#FFFFFF" strokeWidth="3" />
      <ellipse cx="23" cy="22" rx="6" ry="10" transform="rotate(-18 23 22)" fill="#FFFFFF" opacity="0.45" />
      <text
        x="32"
        y="41"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="24"
        fontWeight="700"
        fontFamily="Fredoka, Nunito, sans-serif"
        style={{ paintOrder: 'stroke', stroke: 'rgba(0,0,0,0.22)', strokeWidth: 3 }}
      >
        {index}
      </text>
    </svg>
  );
}

function StarSvg({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20 sm:h-24 sm:w-24" aria-hidden="true">
      <path
        d="M40 6 L49.5 26.8 L72.4 29.3 L55.4 44.8 L60 67.2 L40 55.8 L20 67.2 L24.6 44.8 L7.6 29.3 L30.5 26.8 Z"
        fill="#FACC15"
        stroke="#B45309"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <text
        x="40"
        y="49"
        textAnchor="middle"
        fill="#78350F"
        fontSize="24"
        fontWeight="700"
        fontFamily="Fredoka, Nunito, sans-serif"
      >
        {index}
      </text>
    </svg>
  );
}

export function NumbersPage({ onHome, muted, onToggleMute }: NumbersPageProps) {
  const [activeNum, setActiveNum] = useState<NumberItem>(NUMBER_ITEMS[0]);
  const [mode, setMode] = useState<'stars' | 'balloons'>('stars');
  const [countedUpTo, setCountedUpTo] = useState<number>(0);
  const [celebrate, setCelebrate] = useState(false);
  const [confettiSeed, setConfettiSeed] = useState(0);

  const announceNumber = (item: NumberItem) => {
    speakWordWithSpelling(item.word, item.urduRoman, item.urduScript);
  };

  const selectNumber = (item: NumberItem) => {
    setActiveNum(item);
    setCountedUpTo(0);
    setCelebrate(false);
  };

  return (
    <div className="relative min-h-screen pb-14">
      <CelebrationOverlay active={celebrate} seed={confettiSeed} />

      <TopNav
        title="123 Numbers"
        subtitle="Tap a number to count stars & balloons!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pt-2 sm:px-6">
        {/* Big 1 to 10 selector buttons */}
        <div className="grid grid-cols-5 gap-3 sm:gap-4">
          {NUMBER_ITEMS.map((item) => {
            const isSelected = activeNum.value === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onPointerDown={() => announceNumber(item)}
                onClick={() => selectNumber(item)}
                className={`kid-btn flex aspect-square flex-col items-center justify-center rounded-3xl border-4 text-white cursor-pointer focus-visible:outline-4 focus-visible:outline-white ${item.bg} ${item.shadow} ${
                  isSelected ? 'scale-105 border-yellow-200 ring-4 ring-white' : 'border-white/75'
                }`}
                aria-label={`Number ${item.value}, ${item.word}`}
              >
                <span className="font-display text-4xl font-bold leading-none sm:text-6xl">
                  {item.value}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Counting Stage */}
        <section
          aria-live="polite"
          className="flex flex-col items-center rounded-[2.5rem] border-[6px] border-white bg-white/90 p-5 text-center shadow-[0_12px_36px_rgba(2,132,199,0.2)] sm:p-8"
        >
          <div className="flex w-full flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-20 w-20 items-center justify-center rounded-full font-display text-5xl font-bold text-white shadow-md sm:h-24 sm:w-24 sm:text-6xl ${activeNum.bg}`}
              >
                {activeNum.value}
              </div>
              <div className="text-left">
                <p className="font-display text-3xl font-bold text-sky-950 sm:text-4xl">
                  {activeNum.word}
                </p>
                <p className="flex items-center gap-2 text-xl font-bold text-sky-700">
                  <span className="font-urdu-clear text-2xl">{activeNum.urduScript}</span>
                  <span>·</span>
                  <span>{activeNum.urduRoman}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Toggle Stars vs Balloons */}
              <div className="flex items-center rounded-full bg-sky-100 p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMode('stars');
                    playTapChime();
                  }}
                  className={`rounded-full px-4 py-2 font-display text-base font-bold transition-colors cursor-pointer sm:text-lg ${
                    mode === 'stars'
                      ? 'bg-amber-400 text-amber-950 shadow-sm'
                      : 'text-sky-800 hover:text-sky-950'
                  }`}
                >
                  ⭐ Stars
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('balloons');
                    playTapChime();
                  }}
                  className={`rounded-full px-4 py-2 font-display text-base font-bold transition-colors cursor-pointer sm:text-lg ${
                    mode === 'balloons'
                      ? 'bg-rose-500 text-white shadow-sm'
                      : 'text-sky-800 hover:text-sky-950'
                  }`}
                >
                  🎈 Balloons
                </button>
              </div>

              <button
                type="button"
                onPointerDown={() => announceNumber(activeNum)}
                onClick={(e) => { if (e.detail === 0) announceNumber(activeNum); }}
                className="kid-btn inline-flex items-center gap-2 rounded-full bg-yellow-300 px-5 py-3 font-display text-lg font-bold text-amber-950 shadow-[0_4px_0_#b45309] cursor-pointer"
              >
                <Volume2 className="h-6 w-6 stroke-[2.6]" />
                <span>Say It</span>
              </button>
            </div>
          </div>

          <SpellingDisplay
            englishWord={activeNum.word}
            urduRoman={activeNum.urduRoman}
            urduScript={activeNum.urduScript}
            onLightSurface
          />

          <p className="mt-4 font-display text-lg font-semibold text-sky-800">
            Tap each {mode === 'stars' ? 'star' : 'balloon'} to count!
            {countedUpTo > 0 && (
              <span className="ml-2 text-rose-600">You counted: {countedUpTo}</span>
            )}
            {celebrate && (
              <span className="ml-2 font-bold text-emerald-600">Shabash! ⭐</span>
            )}
          </p>

          {/* Countable Stars or Balloons Grid */}
          <div
            key={`${activeNum.value}-${mode}`}
            className="mt-5 flex min-h-[150px] w-full flex-wrap items-center justify-center gap-3 rounded-3xl bg-sky-50/90 p-5 sm:gap-5 sm:p-7"
          >
            {Array.from({ length: activeNum.value }, (_, i) => {
              const countNum = i + 1;
              const isHighlighted = countNum <= countedUpTo;
              return (
                <button
                  key={countNum}
                  type="button"
                  onPointerDown={() => {
                    if (countNum === activeNum.value) {
                      speakSweetPraise(activeNum.word, {
                        roman: activeNum.urduRoman,
                        script: activeNum.urduScript,
                      });
                    } else {
                      speakText(String(countNum));
                    }
                  }}
                  onClick={() => {
                    setCountedUpTo(countNum);
                    if (countNum === activeNum.value) {
                      playSuccessChime();
                      setCelebrate(true);
                      setConfettiSeed((s) => s + 1);
                    } else {
                      playCountPop(countNum);
                    }
                  }}
                  className={`animate-pop-in cursor-pointer rounded-2xl p-1 transition-transform duration-150 hover:scale-110 active:scale-90 focus-visible:outline-4 focus-visible:outline-amber-400 ${
                    mode === 'balloons' ? 'animate-balloon-bob' : ''
                  } ${isHighlighted ? 'scale-110 drop-shadow-[0_0_12px_rgba(250,204,21,0.9)]' : ''}`}
                  style={{ animationDelay: `${i * 55}ms` }}
                  aria-label={`${mode === 'stars' ? 'Star' : 'Balloon'} ${countNum}`}
                >
                  {mode === 'stars' ? (
                    <StarSvg index={countNum} />
                  ) : (
                    <BalloonSvg
                      color={BALLOON_COLORS[i % BALLOON_COLORS.length]}
                      index={countNum}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
