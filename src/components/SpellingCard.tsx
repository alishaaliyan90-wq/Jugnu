import { getEnglishSpelling, getUrduSpelling } from '../utils/spelling';

interface SpellingDisplayProps {
  englishWord: string;
  urduRoman?: string;
  urduScript?: string;
  darkText?: boolean;
  onLightSurface?: boolean;
}

export function SpellingDisplay({
  englishWord,
  urduRoman,
  urduScript,
  darkText = true,
  onLightSurface = true,
}: SpellingDisplayProps) {
  const en = getEnglishSpelling(englishWord);
  const ur = urduScript ? getUrduSpelling(urduScript) : null;

  const boxClass = onLightSurface
    ? 'bg-white/80 text-slate-900'
    : darkText
      ? 'bg-black/10 text-slate-900'
      : 'bg-white/18 text-white';

  const mutedClass = onLightSurface
    ? 'text-slate-600'
    : darkText
      ? 'text-slate-800/80'
      : 'text-white/90';

  return (
    <div className={`mt-3 flex w-full flex-col gap-2 rounded-2xl px-4 py-3 text-center ${boxClass}`}>
      <div>
        <p className="font-display text-lg font-bold tracking-wider sm:text-xl">
          {en.display}
        </p>
      </div>

      {urduRoman && ur && ur.letters.length > 0 && (
        <div className={`border-t pt-2 ${onLightSurface ? 'border-slate-200' : darkText ? 'border-black/10' : 'border-white/25'}`}>
          <p dir="rtl" className="font-urdu-clear text-xl font-bold sm:text-2xl">
            {ur.glyphDisplay}
          </p>
          <p className={`font-display text-sm font-bold sm:text-base ${mutedClass}`}>
            {ur.namesDisplay}
          </p>
        </div>
      )}
    </div>
  );
}
