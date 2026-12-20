import { useState } from 'react';
import { ArrowRight, Star, Volume2 } from 'lucide-react';
import { CelebrationOverlay } from '../components/CelebrationOverlay';
import { JugnuMascotSvg } from '../components/JugnuScene';
import { TopNav } from '../components/TopNav';
import { COLOR_ITEMS } from '../data/learningData';
import { ColorItem } from '../types';
import { playGentleTryAgain, playSuccessChime, speakLines, speakSweetPraise, speakText } from '../utils/speech';

interface FindColorGamePageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

const OBJECT_SHAPES = ['circle', 'star', 'heart'] as const;
type ObjectShape = (typeof OBJECT_SHAPES)[number];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface Round {
  target: ColorItem;
  choices: ColorItem[];
  shape: ObjectShape;
}

function makeRound(): Round {
  const shuffled = shuffle(COLOR_ITEMS);
  const choices = shuffled.slice(0, 6);
  const target = choices[Math.floor(Math.random() * choices.length)];
  const shape = OBJECT_SHAPES[Math.floor(Math.random() * OBJECT_SHAPES.length)];
  return { target, choices, shape };
}

function ColorShapeIcon({ shape, color }: { shape: ObjectShape; color: ColorItem }) {
  const stroke = color.id === 'white' ? '#94A3B8' : 'rgba(255,255,255,0.85)';
  if (shape === 'star') {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
        <path
          d="M60 10 L74 41 L108 45 L82 69 L89 104 L60 87 L31 104 L38 69 L12 45 L46 41 Z"
          fill={color.hex}
          stroke={stroke}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (shape === 'heart') {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
        <path
          d="M60 104 C18 76 12 42 32 26 C44 16 56 24 60 36 C64 24 76 16 88 26 C108 42 102 76 60 104 Z"
          fill={color.hex}
          stroke={stroke}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
      <circle cx="60" cy="60" r="46" fill={color.hex} stroke={stroke} strokeWidth="6" />
      <ellipse cx="44" cy="42" rx="10" ry="15" transform="rotate(-24 44 42)" fill="#FFFFFF" opacity={color.id === 'white' ? 0 : 0.25} />
    </svg>
  );
}

export function FindColorGamePage({ onHome, muted, onToggleMute }: FindColorGamePageProps) {
  const [round, setRound] = useState<Round>(() => makeRound());
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [wiggleId, setWiggleId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [seed, setSeed] = useState(0);

  const getShapeLabel = (shape: ObjectShape) =>
    shape === 'star' ? 'star' : shape === 'heart' ? 'heart' : 'ball';
  const shapeLabel = getShapeLabel(round.shape);

  const speakRoundPrompt = (r: Round) => {
    speakLines([
      { text: `Find the ${r.target.name} ${getShapeLabel(r.shape)}!`, lang: 'en-GB' },
      { text: r.target.urduRoman, urduScript: r.target.urduScript, lang: 'ur-PK' },
    ]);
  };

  const nextRound = () => {
    const next = makeRound();
    speakRoundPrompt(next);
    setRound(next);
    setStatus('playing');
    setWrongIds([]);
    setWiggleId(null);
  };

  const handlePick = (choice: ColorItem) => {
    if (status === 'correct') return;

    if (choice.id === round.target.id) {
      speakSweetPraise(round.target.name, {
        roman: round.target.urduRoman,
        script: round.target.urduScript,
      });
      playSuccessChime();
      setStatus('correct');
      setScore((s) => s + 1);
      setSeed((s) => s + 1);
    } else {
      speakText('Try again!');
      playGentleTryAgain();
      setStatus('wrong');
      setWiggleId(choice.id);
      if (!wrongIds.includes(choice.id)) setWrongIds((p) => [...p, choice.id]);
      window.setTimeout(() => setWiggleId(null), 460);
    }
  };

  return (
    <div className="min-h-screen pb-14">
      <CelebrationOverlay active={status === 'correct'} seed={seed} />

      <TopNav
        title="Find the Color"
        subtitle="Listen and tap the right color!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
        rightSlot={
          <div className="flex min-h-[54px] items-center gap-1.5 rounded-full bg-amber-400 px-4 font-display text-xl font-bold text-amber-950 shadow-[0_5px_0_#b45309] sm:min-h-[58px]">
            <Star className="h-6 w-6 fill-yellow-100 stroke-amber-950 stroke-[2.2]" />
            <span className="tabular-nums">{score}</span>
          </div>
        }
      />

      <main className="mx-auto max-w-4xl px-4 pt-3 sm:px-6">
        <section className="flex flex-col items-center rounded-[2.5rem] border-[6px] border-white bg-white/92 p-6 text-center shadow-[0_14px_38px_rgba(2,132,199,0.2)] sm:p-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <h2 className="font-display text-3xl font-bold text-sky-950 sm:text-5xl">
              Find the {round.target.name} ({round.target.urduRoman}) {shapeLabel}!
            </h2>
            <button
              type="button"
              onPointerDown={() => speakRoundPrompt(round)}
              onClick={(e) => {
                if (e.detail === 0) speakRoundPrompt(round);
              }}
              className="kid-btn inline-flex h-14 w-14 items-center justify-center rounded-full bg-yellow-300 text-amber-950 shadow-[0_4px_0_#b45309] cursor-pointer"
              aria-label="Hear color name again"
            >
              <Volume2 className="h-7 w-7 stroke-[2.6]" />
            </button>
          </div>

          <div className="mt-7 grid w-full grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
            {round.choices.map((color) => {
              const isCorrectRevealed = status === 'correct' && color.id === round.target.id;
              const isTried = wrongIds.includes(color.id);
              const isWiggling = wiggleId === color.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  onPointerDown={() => handlePick(color)}
                  onClick={(e) => {
                    if (e.detail === 0) handlePick(color);
                  }}
                  disabled={status === 'correct'}
                  className={`kid-btn flex min-h-[146px] flex-col items-center justify-center rounded-[2rem] border-4 border-sky-100 bg-sky-50/70 p-4 shadow-[0_6px_0_#bae6fd] cursor-pointer ${
                    isWiggling ? 'animate-wiggle' : ''
                  } ${
                    isCorrectRevealed
                      ? 'scale-105 bg-emerald-50 ring-8 ring-yellow-300'
                      : isTried
                        ? 'opacity-35'
                        : status === 'correct'
                          ? 'opacity-40'
                          : ''
                  }`}
                  aria-label={`${color.name} ${shapeLabel}`}
                >
                  <ColorShapeIcon shape={round.shape} color={color} />
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex min-h-[86px] flex-col items-center justify-center">
            {status === 'correct' && (
              <div className="animate-pop-in flex flex-wrap items-center justify-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-yellow-300 bg-sky-200">
                  <JugnuMascotSvg className="h-full w-full" />
                </div>
                <span className="font-display text-4xl font-bold text-emerald-600">
                  Shabash! ⭐
                </span>
                <button
                  type="button"
                  onPointerDown={nextRound}
                  onClick={(e) => {
                    if (e.detail === 0) nextRound();
                  }}
                  className="kid-btn inline-flex min-h-[58px] items-center gap-2 rounded-full bg-emerald-500 px-8 font-display text-2xl font-bold text-white shadow-[0_6px_0_#047857] cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="h-7 w-7 stroke-[3]" />
                </button>
              </div>
            )}

            {status === 'wrong' && (
              <p className="animate-pop-in rounded-full bg-amber-100 px-7 py-2.5 font-display text-2xl font-bold text-amber-900">
                Try again! You can find it!
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
