import { useCallback, useState } from 'react';
import { ArrowRight, Star, Volume2 } from 'lucide-react';
import { AnimalArt } from '../components/AnimalArt';
import { CelebrationOverlay } from '../components/CelebrationOverlay';
import { JugnuMascotSvg } from '../components/JugnuScene';
import { TopNav } from '../components/TopNav';
import {
  ABC_ITEMS,
  ALIF_BAY_ITEMS,
  ANIMAL_ITEMS,
  COLOR_ITEMS,
  NUMBER_ITEMS,
} from '../data/learningData';
import { QuizCategory, QuizOption, QuizQuestion } from '../types';
import {
  playGentleTryAgain,
  playSuccessChime,
  speakLines,
  speakSweetPraise,
  speakText,
} from '../utils/speech';

interface QuizPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

const STARS_KEY = 'jugnu_kids_quiz_stars';

function loadStars(): number {
  try {
    const val = Number(localStorage.getItem(STARS_KEY) || '0');
    return Number.isFinite(val) && val >= 0 ? val : 0;
  } catch {
    return 0;
  }
}

function saveStars(stars: number): void {
  try {
    localStorage.setItem(STARS_KEY, String(stars));
  } catch {
    // Ignore storage errors
  }
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistinct<T>(pool: T[], count: number, excludeIndex: number): T[] {
  const candidates = pool.filter((_, idx) => idx !== excludeIndex);
  return shuffle(candidates).slice(0, count);
}

const OPTION_PALETTES = [
  { bg: 'bg-sky-500', shadow: 'shadow-[0_8px_0_#0369a1]' },
  { bg: 'bg-amber-400', shadow: 'shadow-[0_8px_0_#b45309]', darkText: true },
  { bg: 'bg-rose-500', shadow: 'shadow-[0_8px_0_#be123c]' },
];

function generateQuestion(category: QuizCategory, seq: number): QuizQuestion {
  const poolCategories: Exclude<QuizCategory, 'mix'>[] = ['abc', 'numbers', 'colors', 'animals', 'alifbay'];
  const chosenCat: Exclude<QuizCategory, 'mix'> =
    category === 'mix' ? poolCategories[Math.floor(Math.random() * poolCategories.length)] : category;

  if (chosenCat === 'abc') {
    const targetIdx = Math.floor(Math.random() * ABC_ITEMS.length);
    const target = ABC_ITEMS[targetIdx];
    const distractors = pickDistinct(ABC_ITEMS, 2, targetIdx);
    const options: QuizOption[] = shuffle([target, ...distractors]).map((item, idx) => ({
      id: item.letter,
      label: item.letter,
      sublabel: item.word,
      emoji: item.emoji,
      bg: OPTION_PALETTES[idx].bg,
      shadow: OPTION_PALETTES[idx].shadow,
      darkText: OPTION_PALETTES[idx].darkText,
    }));
    return {
      id: `abc-${seq}-${target.letter}`,
      category: 'abc',
      prompt: `Where is the letter ${target.letter}?`,
      spokenPrompt: `Where is the letter ${target.letter}?`,
      correctId: target.letter,
      correctSpoken: `Shabash! That is ${target.letter} for ${target.word}!`,
      options,
    };
  }

  if (chosenCat === 'numbers') {
    const targetIdx = Math.floor(Math.random() * NUMBER_ITEMS.length);
    const target = NUMBER_ITEMS[targetIdx];
    const distractors = pickDistinct(NUMBER_ITEMS, 2, targetIdx);
    const options: QuizOption[] = shuffle([target, ...distractors]).map((item, idx) => ({
      id: String(item.value),
      label: String(item.value),
      sublabel: item.word,
      bg: OPTION_PALETTES[idx].bg,
      shadow: OPTION_PALETTES[idx].shadow,
      darkText: OPTION_PALETTES[idx].darkText,
    }));
    return {
      id: `num-${seq}-${target.value}`,
      category: 'numbers',
      prompt: `Where is number ${target.value} (${target.word})?`,
      spokenPrompt: `Where is the number ${target.value}?`,
      correctId: String(target.value),
      correctSpoken: `That is number ${target.value}`,
      correctEnglish: `Number ${target.value}`,
      correctUrdu: target.urduRoman,
      correctUrduScript: target.urduScript,
      options,
    };
  }

  if (chosenCat === 'colors') {
    const targetIdx = Math.floor(Math.random() * COLOR_ITEMS.length);
    const target = COLOR_ITEMS[targetIdx];
    const distractors = pickDistinct(COLOR_ITEMS, 2, targetIdx);
    const options: QuizOption[] = shuffle([target, ...distractors]).map((item) => ({
      id: item.id,
      label: item.name,
      sublabel: item.urduRoman,
      colorHex: item.hex,
      bg: '',
      shadow: `shadow-[0_8px_0_${item.shadow}]`,
      darkText: item.darkText,
    }));
    return {
      id: `col-${seq}-${target.id}`,
      category: 'colors',
      prompt: `Tap ${target.name} (${target.urduRoman})!`,
      spokenPrompt: `Tap the color ${target.name}!`,
      spokenUrdu: target.urduRoman,
      spokenUrduScript: target.urduScript,
      correctId: target.id,
      correctSpoken: `That is ${target.name}`,
      correctEnglish: target.name,
      correctUrdu: target.urduRoman,
      correctUrduScript: target.urduScript,
      options,
    };
  }

  if (chosenCat === 'animals') {
    const targetIdx = Math.floor(Math.random() * ANIMAL_ITEMS.length);
    const target = ANIMAL_ITEMS[targetIdx];
    const distractors = pickDistinct(ANIMAL_ITEMS, 2, targetIdx);
    const options: QuizOption[] = shuffle([target, ...distractors]).map((item) => ({
      id: item.id,
      label: item.name,
      sublabel: item.urduRoman,
      animalId: item.id,
      bg: 'bg-white',
      shadow: 'shadow-[0_8px_0_#94a3b8]',
      darkText: true,
    }));
    return {
      id: `ani-${seq}-${target.id}`,
      category: 'animals',
      prompt: `Find the ${target.name} (${target.urduRoman})!`,
      spokenPrompt: `Find the ${target.name}!`,
      spokenUrdu: target.urduRoman,
      spokenUrduScript: target.urduScript,
      correctId: target.id,
      correctSpoken: `That is a ${target.name}`,
      correctEnglish: target.name,
      correctUrdu: target.urduRoman,
      correctUrduScript: target.urduScript,
      options,
    };
  }

  // Alif Bay (focus on first 18 familiar letters for young kids aged 3-7)
  const easyUrduPool = ALIF_BAY_ITEMS.slice(0, 18);
  const targetIdx = Math.floor(Math.random() * easyUrduPool.length);
  const target = easyUrduPool[targetIdx];
  const distractors = pickDistinct(easyUrduPool, 2, targetIdx);
  const options: QuizOption[] = shuffle([target, ...distractors]).map((item, idx) => ({
    id: item.name,
    label: item.letter,
    sublabel: item.name,
    isUrdu: true,
    bg: OPTION_PALETTES[idx].bg,
    shadow: OPTION_PALETTES[idx].shadow,
    darkText: OPTION_PALETTES[idx].darkText,
  }));
  return {
    id: `urdu-${seq}-${target.name}`,
    category: 'alifbay',
    prompt: `Where is ${target.name}?`,
    spokenPrompt: `Where is`,
    spokenUrdu: target.name,
    spokenUrduScript: target.letter,
    correctId: target.name,
    correctSpoken: target.phrase,
    correctUrdu: target.phrase,
    correctUrduScript: `${target.letter}، ${target.wordUrdu}`,
    options,
  };
}

const CATEGORIES: { id: QuizCategory; label: string }[] = [
  { id: 'mix', label: 'All Mix' },
  { id: 'abc', label: 'ABC' },
  { id: 'numbers', label: '123' },
  { id: 'colors', label: 'Colors' },
  { id: 'animals', label: 'Animals' },
  { id: 'alifbay', label: 'Alif Bay' },
];

export function QuizPage({ onHome, muted, onToggleMute }: QuizPageProps) {
  const [category, setCategory] = useState<QuizCategory>('mix');
  const [questionSeq, setQuestionSeq] = useState(1);
  const [question, setQuestion] = useState<QuizQuestion>(() => generateQuestion('mix', 1));
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [wiggleId, setWiggleId] = useState<string | null>(null);
  const [stars, setStars] = useState<number>(() => loadStars());
  const [confettiSeed, setConfettiSeed] = useState(0);

  const speakPromptLines = useCallback((q: QuizQuestion) => {
    if (q.spokenUrdu) {
      speakLines([
        { text: q.spokenPrompt, lang: 'en-GB', pauseAfterMs: 140 },
        { text: q.spokenUrdu, urduScript: q.spokenUrduScript, lang: 'ur-PK' },
      ]);
    } else {
      speakText(q.spokenPrompt, 'en-GB');
    }
  }, []);

  const speakShortFeedback = useCallback((q: QuizQuestion) => {
    if (q.correctUrdu) {
      speakSweetPraise(q.correctEnglish, {
        roman: q.correctUrdu,
        script: q.correctUrduScript,
      });
    } else {
      const rest = q.correctSpoken.startsWith('Shabash! ')
        ? q.correctSpoken.slice('Shabash! '.length)
        : q.correctSpoken;
      speakSweetPraise(rest);
    }
  }, []);

  const startNext = useCallback(
    (nextCat: QuizCategory = category) => {
      const nextSeq = questionSeq + 1;
      const nextQ = generateQuestion(nextCat, nextSeq);
      speakPromptLines(nextQ);
      setQuestionSeq(nextSeq);
      setQuestion(nextQ);
      setStatus('playing');
      setWrongIds([]);
      setWiggleId(null);
    },
    [category, questionSeq, speakPromptLines]
  );

  const handleCategoryChange = (cat: QuizCategory) => {
    setCategory(cat);
    startNext(cat);
  };

  const handleAnswer = (opt: QuizOption) => {
    if (status === 'correct') return;

    if (opt.id === question.correctId) {
      speakShortFeedback(question);
      playSuccessChime();
      setStatus('correct');
      setConfettiSeed((s) => s + 1);
      const nextStars = stars + 1;
      setStars(nextStars);
      saveStars(nextStars);
    } else {
      speakText('Try again!');
      playGentleTryAgain();
      setStatus('wrong');
      setWiggleId(opt.id);
      if (!wrongIds.includes(opt.id)) {
        setWrongIds((prev) => [...prev, opt.id]);
      }
      window.setTimeout(() => setWiggleId(null), 460);
    }
  };

  return (
    <div className="relative min-h-screen pb-14">
      <CelebrationOverlay active={status === 'correct'} seed={confettiSeed} />

      <TopNav
        title="Quiz Game"
        subtitle="Listen, tap, and win stars!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
        rightSlot={
          <div
            className="flex min-h-[54px] items-center gap-1.5 rounded-full bg-amber-400 px-4 font-display text-xl font-bold text-amber-950 shadow-[0_5px_0_#b45309] sm:min-h-[58px] sm:text-2xl"
            aria-label={`Stars earned: ${stars}`}
          >
            <Star className="h-6 w-6 fill-yellow-100 stroke-amber-950 stroke-[2.2]" />
            <span className="tabular-nums">{stars}</span>
          </div>
        }
      />

      <main className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 pt-2 sm:px-6">
        {/* Interactive Quiz Topic Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/80 p-1.5 shadow-sm">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onPointerDown={() => handleCategoryChange(cat.id)}
              onClick={(e) => {
                if (e.detail === 0) handleCategoryChange(cat.id);
              }}
              className={`rounded-full px-4 py-2 font-display text-sm font-bold whitespace-nowrap transition-colors cursor-pointer sm:px-5 sm:text-base ${
                category === cat.id
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'text-sky-900 hover:bg-sky-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Question Card */}
        <section
          aria-live="polite"
          className="flex w-full flex-col items-center rounded-[2.5rem] border-[6px] border-white bg-white/92 p-6 text-center shadow-[0_14px_38px_rgba(2,132,199,0.22)] sm:p-9"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <h2 className="font-display text-3xl font-bold text-sky-950 sm:text-5xl">
              {question.prompt}
            </h2>
            <button
              type="button"
              onPointerDown={() => speakPromptLines(question)}
              onClick={(e) => {
                if (e.detail === 0) speakPromptLines(question);
              }}
              className="kid-btn inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-amber-950 shadow-[0_4px_0_#b45309] cursor-pointer"
              aria-label="Hear question again"
            >
              <Volume2 className="h-7 w-7 stroke-[2.6]" />
            </button>
          </div>

          {/* 3 Big Options */}
          <div className="mt-7 grid w-full grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {question.options.map((opt) => {
              const isCorrectRevealed = status === 'correct' && opt.id === question.correctId;
              const isWrongTried = wrongIds.includes(opt.id);
              const isWiggling = wiggleId === opt.id;
              const isColorOpt = Boolean(opt.colorHex);
              const textClass = opt.darkText ? 'text-slate-900' : 'text-white';

              return (
                <button
                  key={opt.id}
                  type="button"
                  onPointerDown={() => handleAnswer(opt)}
                  onClick={(e) => {
                    if (e.detail === 0) handleAnswer(opt);
                  }}
                  disabled={status === 'correct'}
                  style={
                    isColorOpt
                      ? {
                          backgroundColor: opt.colorHex,
                        }
                      : undefined
                  }
                  className={`kid-btn flex min-h-[145px] flex-col items-center justify-center rounded-[2rem] border-[5px] p-4 cursor-pointer focus-visible:outline-4 focus-visible:outline-violet-500 sm:min-h-[210px] ${
                    isColorOpt && opt.colorHex === '#FFFFFF'
                      ? 'border-slate-300'
                      : 'border-white'
                  } ${opt.bg} ${opt.shadow} ${textClass} ${
                    isWiggling ? 'animate-wiggle' : ''
                  } ${
                    isCorrectRevealed
                      ? 'scale-105 ring-8 ring-yellow-300'
                      : isWrongTried
                        ? 'opacity-45'
                        : status === 'correct'
                          ? 'opacity-40'
                          : ''
                  }`}
                >
                  {opt.animalId ? (
                    <div className="mb-2 h-24 w-24 sm:h-28 sm:w-28">
                      <AnimalArt id={opt.animalId} className="h-full w-full" />
                    </div>
                  ) : (
                    <span
                      className={`leading-tight drop-shadow-[0_2px_0_rgba(0,0,0,0.16)] ${
                        opt.isUrdu
                          ? 'font-urdu-clear text-7xl font-bold sm:text-8xl'
                          : isColorOpt
                            ? 'font-display text-3xl font-bold sm:text-4xl'
                            : 'font-display text-6xl font-bold sm:text-7xl'
                      }`}
                    >
                      {opt.label}
                    </span>
                  )}

                  {opt.emoji && !opt.animalId && (
                    <span className="mt-1 text-3xl" aria-hidden="true">
                      {opt.emoji}
                    </span>
                  )}

                  {opt.sublabel && (
                    <span
                      className={`mt-1 font-display text-lg font-bold ${
                        opt.darkText ? 'text-slate-700' : 'text-white/95'
                      }`}
                    >
                      {opt.sublabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Gentle feedback zone */}
          <div className="mt-7 flex min-h-[92px] flex-col items-center justify-center gap-3">
            {status === 'correct' && (
              <div className="animate-pop-in flex flex-col items-center gap-4 sm:flex-row">
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-yellow-300 bg-sky-200 shadow-md">
                    <JugnuMascotSvg className="h-full w-full" />
                  </div>
                  <div className="text-left">
                    <p className="font-display text-4xl font-bold text-emerald-600 sm:text-5xl">
                      Shabash! ⭐
                    </p>
                    <p className="font-display text-lg font-bold text-sky-900">
                      You got a shiny star!
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onPointerDown={() => startNext(category)}
                  onClick={(e) => {
                    if (e.detail === 0) startNext(category);
                  }}
                  className="kid-btn inline-flex min-h-[60px] items-center gap-2 rounded-full bg-emerald-500 px-8 py-3 font-display text-2xl font-bold text-white shadow-[0_6px_0_#047857] cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="h-7 w-7 stroke-[3]" />
                </button>
              </div>
            )}

            {status === 'wrong' && (
              <div className="animate-pop-in flex items-center gap-3 rounded-full bg-amber-100 px-7 py-3">
                <span className="font-display text-2xl font-bold text-amber-900 sm:text-3xl">
                  Try again! You can do it!
                </span>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
