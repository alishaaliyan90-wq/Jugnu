import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { JugnuHeroSceneSvg, JugnuMascotSvg } from '../components/JugnuScene';
import { PageId, TracingMode } from '../types';
import { speakLines, speakText } from '../utils/speech';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenTracing: (mode: TracingMode) => void;
  muted: boolean;
  onToggleMute: () => void;
}

type AgeGroup = 'little' | 'big';

interface TopicCard {
  key: string;
  label: string;
  urdu: string;
  symbol: string;
  isTextSymbol?: boolean;
  isUrduSymbol?: boolean;
  bg: string;
  shadow: string;
  spoken: string;
  spokenLang?: 'en-GB' | 'ur-PK';
  spokenUrdu?: string;
  targetPage?: Exclude<PageId, 'home' | 'tracing'>;
  tracingMode?: TracingMode;
}

const LITTLE_KIDS_TOPICS: TopicCard[] = [
  {
    key: 'abc',
    label: 'ABC',
    urdu: 'اے بی سی',
    symbol: 'ABC',
    isTextSymbol: true,
    bg: 'bg-gradient-to-b from-rose-400 to-rose-600',
    shadow: 'shadow-[0_8px_0_#9f1239,0_14px_24px_rgba(190,18,60,0.28)]',
    spoken: 'A B C',
    targetPage: 'abc',
  },
  {
    key: 'numbers',
    label: '123',
    urdu: 'گنتی ۱ تا ۱۰',
    symbol: '123',
    isTextSymbol: true,
    bg: 'bg-gradient-to-b from-amber-300 to-orange-500',
    shadow: 'shadow-[0_8px_0_#c2410c,0_14px_24px_rgba(234,88,12,0.28)]',
    spoken: '1 2 3',
    targetPage: 'numbers',
  },
  {
    key: 'colors',
    label: 'Colors',
    urdu: 'رنگ',
    symbol: '🎨',
    bg: 'bg-gradient-to-b from-fuchsia-400 to-pink-600',
    shadow: 'shadow-[0_8px_0_#9d174d,0_14px_24px_rgba(190,24,93,0.28)]',
    spoken: 'Colors',
    targetPage: 'colors',
  },
  {
    key: 'animals',
    label: 'Animals',
    urdu: 'جانور',
    symbol: '🦁',
    bg: 'bg-gradient-to-b from-emerald-400 to-green-600',
    shadow: 'shadow-[0_8px_0_#15803d,0_14px_24px_rgba(22,163,74,0.28)]',
    spoken: 'Animals',
    targetPage: 'animals',
  },
  {
    key: 'alifbay',
    label: 'Alif Bay',
    urdu: 'حروف تہجی',
    symbol: 'ا ب پ',
    isUrduSymbol: true,
    bg: 'bg-gradient-to-b from-cyan-400 to-sky-600',
    shadow: 'shadow-[0_8px_0_#0369a1,0_14px_24px_rgba(2,132,199,0.28)]',
    spoken: 'Alif Bay',
    spokenLang: 'ur-PK',
    spokenUrdu: 'الف بے',
    targetPage: 'alifbay',
  },
  {
    key: 'shapes',
    label: 'Shapes',
    urdu: 'اشکال',
    symbol: '🔷',
    bg: 'bg-gradient-to-b from-teal-400 to-cyan-700',
    shadow: 'shadow-[0_8px_0_#115e59,0_14px_24px_rgba(15,118,110,0.28)]',
    spoken: 'Shapes',
    targetPage: 'shapes',
  },
  {
    key: 'fruitsveggies',
    label: 'Fruits & Veggies',
    urdu: 'پھل اور سبزیاں',
    symbol: '🍎',
    bg: 'bg-gradient-to-b from-lime-400 to-emerald-600',
    shadow: 'shadow-[0_8px_0_#166534,0_14px_24px_rgba(21,128,61,0.28)]',
    spoken: 'Fruits and Vegetables',
    targetPage: 'fruitsveggies',
  },
  {
    key: 'bodyparts',
    label: 'Body Parts',
    urdu: 'جسم کے حصے',
    symbol: '👀',
    bg: 'bg-gradient-to-b from-pink-400 to-rose-500',
    shadow: 'shadow-[0_8px_0_#be123c,0_14px_24px_rgba(225,29,72,0.28)]',
    spoken: 'Body Parts',
    targetPage: 'bodyparts',
  },
  {
    key: 'rhymes',
    label: 'Rhymes',
    urdu: 'نظمیں',
    symbol: '🎵',
    bg: 'bg-gradient-to-b from-indigo-400 to-blue-600',
    shadow: 'shadow-[0_8px_0_#1e40af,0_14px_24px_rgba(37,99,235,0.28)]',
    spoken: 'Nazmen',
    spokenLang: 'ur-PK',
    spokenUrdu: 'نظمیں',
    targetPage: 'rhymes',
  },
  {
    key: 'coloring',
    label: 'Coloring',
    urdu: 'رنگ بھرنا',
    symbol: '🖍️',
    bg: 'bg-gradient-to-b from-purple-400 to-fuchsia-600',
    shadow: 'shadow-[0_8px_0_#7e22ce,0_14px_24px_rgba(147,51,234,0.28)]',
    spoken: 'Rang Bharna',
    spokenLang: 'ur-PK',
    spokenUrdu: 'رنگ بھرنا',
    targetPage: 'coloring',
  },
  {
    key: 'findcolor',
    label: 'Find the Color',
    urdu: 'رنگ ڈھونڈیں',
    symbol: '🎯',
    bg: 'bg-gradient-to-b from-orange-400 to-red-500',
    shadow: 'shadow-[0_8px_0_#b91c1c,0_14px_24px_rgba(220,38,38,0.28)]',
    spoken: 'Find the Color Game',
    targetPage: 'findcolor',
  },
  {
    key: 'quiz',
    label: 'Quiz Game',
    urdu: 'کوئز گیم',
    symbol: '⭐',
    bg: 'bg-gradient-to-b from-violet-400 to-purple-700',
    shadow: 'shadow-[0_8px_0_#581c87,0_14px_24px_rgba(124,58,237,0.3)]',
    spoken: 'Quiz Game',
    targetPage: 'quiz',
  },
];

const BIG_KIDS_TOPICS: TopicCard[] = [
  {
    key: 'trace-abc',
    label: 'ABC Tracing',
    urdu: 'حروف لکھیں',
    symbol: '✍️',
    bg: 'bg-gradient-to-b from-rose-400 to-pink-600',
    shadow: 'shadow-[0_8px_0_#9f1239,0_14px_24px_rgba(190,18,60,0.28)]',
    spoken: 'ABC Tracing',
    tracingMode: 'abc',
  },
  {
    key: 'trace-123',
    label: '123 Tracing',
    urdu: 'گنتی لکھیں',
    symbol: '🔢',
    bg: 'bg-gradient-to-b from-amber-300 to-orange-500',
    shadow: 'shadow-[0_8px_0_#c2410c,0_14px_24px_rgba(234,88,12,0.28)]',
    spoken: '1 2 3 Tracing',
    tracingMode: 'numbers',
  },
  {
    key: 'trace-alif',
    label: 'Alif Bay Tracing',
    urdu: 'اردو لکھیں',
    symbol: '🖋️',
    bg: 'bg-gradient-to-b from-cyan-400 to-sky-600',
    shadow: 'shadow-[0_8px_0_#0369a1,0_14px_24px_rgba(2,132,199,0.28)]',
    spoken: 'Alif Bay Tracing',
    spokenLang: 'ur-PK',
    spokenUrdu: 'الف بے لکھنا',
    tracingMode: 'alifbay',
  },
  {
    key: 'opposites',
    label: 'Opposite Words',
    urdu: 'متضاد الفاظ',
    symbol: '↔️',
    bg: 'bg-gradient-to-b from-orange-400 to-amber-600',
    shadow: 'shadow-[0_8px_0_#92400e,0_14px_24px_rgba(180,83,9,0.28)]',
    spoken: 'Opposite Words',
    targetPage: 'opposites',
  },
  {
    key: 'daysmonths',
    label: 'Days & Months',
    urdu: 'دن اور مہینے',
    symbol: '📅',
    bg: 'bg-gradient-to-b from-sky-400 to-blue-600',
    shadow: 'shadow-[0_8px_0_#1e3a8a,0_14px_24px_rgba(29,78,216,0.28)]',
    spoken: 'Days and Months',
    targetPage: 'daysmonths',
  },
  {
    key: 'seasons',
    label: 'Seasons',
    urdu: 'موسم',
    symbol: '🌸',
    bg: 'bg-gradient-to-b from-fuchsia-400 to-purple-600',
    shadow: 'shadow-[0_8px_0_#6b21a8,0_14px_24px_rgba(126,34,206,0.28)]',
    spoken: 'Seasons',
    targetPage: 'seasons',
  },
  {
    key: 'big-shapes',
    label: 'Shapes',
    urdu: 'اشکال کی پہچان',
    symbol: '🔶',
    bg: 'bg-gradient-to-b from-emerald-400 to-teal-600',
    shadow: 'shadow-[0_8px_0_#115e59,0_14px_24px_rgba(15,118,110,0.28)]',
    spoken: 'Shapes',
    targetPage: 'shapes',
  },
  {
    key: 'big-quiz',
    label: 'Quiz Game',
    urdu: 'ذہین کوئز',
    symbol: '🏆',
    bg: 'bg-gradient-to-b from-violet-400 to-indigo-700',
    shadow: 'shadow-[0_8px_0_#3730a3,0_14px_24px_rgba(67,56,202,0.3)]',
    spoken: 'Quiz Game',
    targetPage: 'quiz',
  },
];

const AGE_KEY = 'jugnu_kids_age_group';

function loadInitialAge(): AgeGroup {
  try {
    const saved = localStorage.getItem(AGE_KEY);
    return saved === 'big' ? 'big' : 'little';
  } catch {
    return 'little';
  }
}

export function HomePage({ onNavigate, onOpenTracing, muted, onToggleMute }: HomePageProps) {
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(() => loadInitialAge());

  const visibleTopics = ageGroup === 'little' ? LITTLE_KIDS_TOPICS : BIG_KIDS_TOPICS;

  const chooseAgeGroup = (group: AgeGroup) => {
    setAgeGroup(group);
    try {
      localStorage.setItem(AGE_KEY, group);
    } catch {
      // Ignore storage errors
    }
  };

  const speakSalaam = () => {
    speakLines([
      { text: 'Assalaamu Alaikum!', urduScript: 'السلام علیکم!', lang: 'ur-PK', rate: 0.8, pitch: 1.15, pauseAfterMs: 220 },
      { text: 'Welcome to Jugnu Kids!', lang: 'en-GB', rate: 0.8, pitch: 1.15, pauseAfterMs: 220 },
      { text: 'Seekho, Khelo, Muskuraho!', urduScript: 'سیکھو، کھیلو، مسکراؤ!', lang: 'ur-PK', rate: 0.8, pitch: 1.15 },
    ]);
  };

  const openTopic = (card: TopicCard) => {
    if (card.tracingMode) {
      onOpenTracing(card.tracingMode);
    } else if (card.targetPage) {
      onNavigate(card.targetPage);
    }
  };

  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center px-3.5 pt-3 pb-10 sm:px-6 sm:pt-5">
      {/* Compact floating Sound toggle */}
      <button
        type="button"
        onClick={onToggleMute}
        className={`kid-btn fixed top-3 right-3 z-30 inline-flex h-[48px] w-[48px] items-center justify-center rounded-full border-2 border-white cursor-pointer focus-visible:outline-4 focus-visible:outline-white sm:top-5 sm:right-5 sm:h-[54px] sm:w-[54px] ${
          muted
            ? 'bg-slate-200 text-slate-600 shadow-[0_4px_0_#94a3b8]'
            : 'bg-white text-sky-700 shadow-[0_4px_0_#0284c7]'
        }`}
        aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
      >
        {muted ? <VolumeX className="h-6 w-6 stroke-[2.6]" /> : <Volume2 className="h-6 w-6 stroke-[2.6]" />}
      </button>

      {/* 1. Pure CSS + SVG Hero Banner: never disappears, zero loading delay, fixed height */}
      <section
        aria-label="Jugnu Kids Welcome Banner"
        className="relative w-full overflow-hidden rounded-[2.25rem] border-[6px] border-white bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-400 shadow-[0_14px_36px_rgba(2,132,199,0.28)] sm:rounded-[2.75rem]"
      >
        <div className="relative h-[248px] w-full sm:h-[304px] md:h-[344px]">
          <JugnuHeroSceneSvg />

          {/* Tiny twinkling sky sparkles */}
          <span
            aria-hidden="true"
            className="animate-twinkle pointer-events-none absolute top-4 left-[14%] text-2xl sm:text-3xl"
          >
            ✨
          </span>
          <span
            aria-hidden="true"
            className="animate-twinkle pointer-events-none absolute top-7 right-[15%] text-xl sm:text-2xl"
            style={{ animationDelay: '0.8s' }}
          >
            ⭐
          </span>

          {/* Centered Title + Waving Inline SVG Jugnu Mascot */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-3 pt-1 text-center">
            <h1 className="font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_4px_0_#0284c7] sm:text-6xl md:text-7xl">
              Jugnu Kids
            </h1>
            <p className="mt-0.5 font-display text-base font-bold text-white drop-shadow-[0_2px_0_#0369a1] sm:mt-1 sm:text-2xl">
              Seekho, Khelo, Muskuraho!
            </p>

            {/* Cute smiling & waving Jugnu mascot in the middle */}
            <button
              type="button"
              onPointerDown={speakSalaam}
              onClick={(e) => {
                if (e.detail === 0) speakSalaam();
              }}
              aria-label="Tap Jugnu mascot to say Assalamualaikum"
              className="animate-mascot-wave animate-firefly-ring group relative mt-2 flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-[5px] border-yellow-200 bg-gradient-to-b from-sky-300 to-sky-100 p-0.5 cursor-pointer focus-visible:outline-4 focus-visible:outline-white sm:mt-2.5 sm:h-36 sm:w-36 md:h-40 md:w-40"
            >
              <JugnuMascotSvg animateWave className="h-full w-full transition-transform duration-150 group-hover:scale-105" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Assalamualaikum Greeting Bar with instant soft female voice speaker */}
      <div className="mt-4 flex w-full max-w-2xl items-center justify-between gap-3 rounded-full border-[4px] border-white bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 px-4 py-2.5 shadow-[0_7px_0_#f59e0b,0_12px_24px_rgba(245,158,11,0.22)] sm:mt-5 sm:px-6 sm:py-3">
        <div className="min-w-0 flex-1 text-left">
          <p className="font-urdu-clear text-xl font-bold leading-tight text-amber-950 sm:text-2xl">
            السلام علیکم!
          </p>
          <p className="font-display truncate text-sm font-bold text-amber-900 sm:text-lg">
            Assalaamu Alaikum! Tap to listen
          </p>
        </div>

        <button
          type="button"
          onPointerDown={speakSalaam}
          onClick={(e) => {
            if (e.detail === 0) speakSalaam();
          }}
          className="kid-btn animate-greeting-pulse inline-flex min-h-[50px] shrink-0 items-center gap-2 rounded-full border-2 border-white bg-gradient-to-b from-emerald-400 to-emerald-600 px-5 font-display text-base font-bold text-white shadow-[0_4px_0_#047857] cursor-pointer focus-visible:outline-4 focus-visible:outline-amber-400 sm:min-h-[54px] sm:px-6 sm:text-lg"
          aria-label="Hear Assalamualaikum greeting"
        >
          <Volume2 className="h-6 w-6 stroke-[2.6]" aria-hidden="true" />
          <span>Suno</span>
        </button>
      </div>

      {/* 4. Two Big Age-Group Buttons: Chhote Bachay (3-6 saal) & Baray Bachay (7-12 saal) */}
      <section aria-label="Choose Age Group" className="mt-5 w-full max-w-3xl sm:mt-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
          <button
            type="button"
            onPointerDown={() =>
              speakLines([
                { text: 'Chhote Bachay!', urduScript: 'چھوٹے بچے!', lang: 'ur-PK', pauseAfterMs: 160 },
                { text: '3 to 6 years.', lang: 'en-GB' },
              ])
            }
            onClick={() => chooseAgeGroup('little')}
            aria-pressed={ageGroup === 'little'}
            className={`kid-btn flex min-h-[84px] items-center justify-center gap-3 rounded-[2rem] border-[5px] px-5 py-3 text-center cursor-pointer focus-visible:outline-4 focus-visible:outline-white sm:min-h-[96px] ${
              ageGroup === 'little'
                ? 'scale-[1.02] border-yellow-200 bg-gradient-to-b from-pink-400 to-rose-600 text-white shadow-[0_8px_0_#9f1239,0_14px_26px_rgba(225,29,72,0.3)] ring-4 ring-white'
                : 'border-white bg-white/92 text-sky-950 shadow-[0_6px_0_#7dd3fc]'
            }`}
          >
            <span className="text-4xl sm:text-5xl" aria-hidden="true">
              🧸
            </span>
            <div className="text-left">
              <p className="font-display text-xl font-bold leading-tight whitespace-nowrap sm:text-2xl">
                Chhote Bachay
              </p>
              <p
                className={`font-display text-sm font-bold sm:text-base ${
                  ageGroup === 'little' ? 'text-yellow-100' : 'text-sky-700'
                }`}
              >
                3–6 saal · <span className="font-urdu-clear">چھوٹے بچے</span>
              </p>
            </div>
          </button>

          <button
            type="button"
            onPointerDown={() =>
              speakLines([
                { text: 'Baray Bachay!', urduScript: 'بڑے بچے!', lang: 'ur-PK', pauseAfterMs: 160 },
                { text: '7 to 12 years.', lang: 'en-GB' },
              ])
            }
            onClick={() => chooseAgeGroup('big')}
            aria-pressed={ageGroup === 'big'}
            className={`kid-btn flex min-h-[84px] items-center justify-center gap-3 rounded-[2rem] border-[5px] px-5 py-3 text-center cursor-pointer focus-visible:outline-4 focus-visible:outline-white sm:min-h-[96px] ${
              ageGroup === 'big'
                ? 'scale-[1.02] border-yellow-200 bg-gradient-to-b from-indigo-400 to-violet-700 text-white shadow-[0_8px_0_#4c1d95,0_14px_26px_rgba(109,40,217,0.3)] ring-4 ring-white'
                : 'border-white bg-white/92 text-sky-950 shadow-[0_6px_0_#7dd3fc]'
            }`}
          >
            <span className="text-4xl sm:text-5xl" aria-hidden="true">
              🚀
            </span>
            <div className="text-left">
              <p className="font-display text-xl font-bold leading-tight whitespace-nowrap sm:text-2xl">
                Baray Bachay
              </p>
              <p
                className={`font-display text-sm font-bold sm:text-base ${
                  ageGroup === 'big' ? 'text-yellow-100' : 'text-sky-700'
                }`}
              >
                7–12 saal · <span className="font-urdu-clear">بڑے بچے</span>
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* 5. Uniform Playful Topic Cards (strictly for the selected age group) */}
      <main aria-label="Learning Topics" className="mt-6 w-full max-w-5xl sm:mt-7">
        <div
          key={ageGroup}
          className="grid grid-cols-2 items-stretch gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4"
        >
          {visibleTopics.map((card, idx) => {
            const bobDur = `${(1.9 + (idx % 4) * 0.2).toFixed(1)}s`;
            const bobDelay = `-${(idx * 0.28).toFixed(2)}s`;
            return (
              <button
                key={card.key}
                type="button"
                onPointerDown={() =>
                  speakText(card.spoken, card.spokenLang ?? 'en-GB', 0.8, card.spokenUrdu)
                }
                onClick={() => openTopic(card)}
                style={
                  {
                    '--bob-dur': bobDur,
                    '--bob-delay': bobDelay,
                  } as React.CSSProperties
                }
                className={`animate-card-bob flex h-full min-h-[178px] w-full flex-col items-center justify-center rounded-[2rem] border-[5px] border-white p-3.5 text-center text-white transition-transform duration-150 cursor-pointer focus-visible:outline-4 focus-visible:outline-white sm:min-h-[205px] sm:p-5 ${card.bg} ${card.shadow}`}
              >
                {/* Big clear picture / symbol */}
                <div className="mb-2 flex h-20 w-20 items-center justify-center rounded-full bg-white/25 shadow-inner sm:h-24 sm:w-24">
                  <span
                    className={`leading-none drop-shadow-[0_3px_0_rgba(0,0,0,0.22)] ${
                      card.isUrduSymbol
                        ? 'font-urdu-clear text-2xl font-bold whitespace-nowrap sm:text-3xl'
                        : card.isTextSymbol
                          ? 'font-display text-3xl font-bold tracking-wide sm:text-4xl'
                          : 'text-5xl sm:text-6xl'
                    }`}
                    aria-hidden="true"
                  >
                    {card.symbol}
                  </span>
                </div>

                {/* English Name */}
                <span className="font-display text-lg font-bold leading-tight drop-shadow-[0_2px_0_rgba(0,0,0,0.18)] sm:text-xl">
                  {card.label}
                </span>

                {/* Urdu Name */}
                <span className="font-urdu-clear mt-0.5 text-base font-bold leading-snug text-yellow-100 sm:text-lg">
                  {card.urdu}
                </span>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
