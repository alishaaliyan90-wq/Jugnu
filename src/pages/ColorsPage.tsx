import { useState } from 'react';
import { ArrowLeft, Home, Volume2 } from 'lucide-react';
import { SpellingDisplay } from '../components/SpellingCard';
import { TopNav } from '../components/TopNav';
import { COLOR_ITEMS } from '../data/learningData';
import { ColorItem } from '../types';
import { speakWordWithSpelling } from '../utils/spelling';

interface ColorsPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export function ColorsPage({ onHome, muted, onToggleMute }: ColorsPageProps) {
  const [activeColor, setActiveColor] = useState<ColorItem | null>(null);

  const pickColor = (color: ColorItem) => {
    setActiveColor(color);
    speakWordWithSpelling(color.name, color.urduRoman, color.urduScript);
  };

  if (activeColor) {
    const textColor = activeColor.darkText ? 'text-slate-900' : 'text-white';
    const subTextColor = activeColor.darkText ? 'text-slate-800/90' : 'text-white/95';
    const btnSurface = activeColor.darkText
      ? 'bg-slate-900 text-white shadow-[0_6px_0_#020617]'
      : 'bg-white text-slate-900 shadow-[0_6px_0_rgba(0,0,0,0.28)]';

    return (
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-between p-5 transition-colors duration-300 sm:p-8 ${textColor}`}
        style={{ backgroundColor: activeColor.hex }}
      >
        <div className="flex w-full max-w-5xl items-center justify-between gap-3">
          <button
            type="button"
            onClick={onHome}
            className={`kid-btn inline-flex min-h-[56px] items-center gap-2 rounded-full px-6 py-3 font-display text-xl font-bold cursor-pointer ${btnSurface}`}
          >
            <Home className="h-6 w-6 stroke-[2.8]" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveColor(null)}
            className={`kid-btn inline-flex min-h-[56px] items-center gap-2 rounded-full px-6 py-3 font-display text-xl font-bold cursor-pointer ${btnSurface}`}
          >
            <ArrowLeft className="h-6 w-6 stroke-[2.8]" />
            <span>All Colors</span>
          </button>
        </div>

        <div className="animate-pop-in flex w-full max-w-md flex-col items-center text-center">
          <div className="mb-3 text-7xl sm:text-8xl" role="img" aria-label={activeColor.example}>
            {activeColor.exampleEmoji}
          </div>
          <h1 className="font-display text-6xl font-bold leading-none sm:text-7xl">
            {activeColor.name}
          </h1>
          <div className={`mt-3 flex flex-wrap items-center justify-center gap-3 ${subTextColor}`}>
            <span className="font-urdu text-4xl font-bold sm:text-6xl">
              {activeColor.urduScript}
            </span>
            <span className="font-display text-3xl font-bold sm:text-4xl">
              ({activeColor.urduRoman})
            </span>
          </div>

          <SpellingDisplay
            englishWord={activeColor.name}
            urduRoman={activeColor.urduRoman}
            urduScript={activeColor.urduScript}
            darkText={activeColor.darkText}
            onLightSurface={false}
          />
        </div>

        <button
          type="button"
          onPointerDown={() => speakWordWithSpelling(activeColor.name, activeColor.urduRoman, activeColor.urduScript)}
          onClick={(e) => {
            if (e.detail === 0) speakWordWithSpelling(activeColor.name, activeColor.urduRoman, activeColor.urduScript);
          }}
          className={`kid-btn inline-flex min-h-[68px] items-center gap-3 rounded-full px-10 py-4 font-display text-2xl font-bold cursor-pointer ${btnSurface}`}
        >
          <Volume2 className="h-8 w-8 stroke-[2.8]" />
          <span>Hear Again</span>
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-14">
      <TopNav
        title="Colors · رنگ"
        subtitle="Tap a color to hear English & Urdu spelling!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto max-w-5xl px-4 pt-3 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
          {COLOR_ITEMS.map((color) => (
            <button
              key={color.id}
              type="button"
              onPointerDown={() => speakWordWithSpelling(color.name, color.urduRoman, color.urduScript)}
              onClick={() => setActiveColor(color)}
              className={`kid-card flex min-h-[155px] flex-col items-center justify-center rounded-[2.25rem] p-5 text-center cursor-pointer focus-visible:outline-4 focus-visible:outline-sky-600 sm:min-h-[185px] ${
                color.needsBorder ? 'border-[5px] border-slate-300' : 'border-[5px] border-white/85'
              } ${color.darkText ? 'text-slate-900' : 'text-white'}`}
              style={{
                backgroundColor: color.hex,
                boxShadow: `0 8px 0 ${color.shadow}, 0 14px 28px rgba(15,23,42,0.14)`,
              }}
              aria-label={`${color.name}, ${color.urduRoman}`}
            >
              <span className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                {color.name}
              </span>
              <span className="font-urdu-clear mt-1 text-3xl font-bold sm:text-4xl">
                {color.urduScript}
              </span>
              <span className="mt-0.5 font-display text-lg font-semibold opacity-90 sm:text-xl">
                {color.urduRoman}
              </span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
