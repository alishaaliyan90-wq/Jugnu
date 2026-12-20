import { createContext, useContext } from 'react';
import { ArrowLeft, Home, Volume2, VolumeX } from 'lucide-react';
import { speakText } from '../utils/speech';

export const NavBackContext = createContext<(() => void) | null>(null);

interface TopNavProps {
  title: string;
  subtitle?: string;
  onHome: () => void;
  onBack?: () => void;
  muted: boolean;
  onToggleMute: () => void;
  accentClass?: string;
  rightSlot?: React.ReactNode;
}

export function TopNav({
  title,
  subtitle,
  onHome,
  onBack,
  muted,
  onToggleMute,
  accentClass = 'bg-amber-400 text-amber-950 shadow-[0_5px_0_#b45309]',
  rightSlot,
}: TopNavProps) {
  const ctxBack = useContext(NavBackContext);
  const handleBack = onBack ?? ctxBack ?? onHome;

  return (
    <header className="sticky top-0 z-30 mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3.5">
      {/* Big easy-to-tap Home + Wapas (Back) buttons */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
        <button
          type="button"
          onPointerDown={() => speakText('Wapas', 'ur-PK', 0.8, 'واپس')}
          onClick={handleBack}
          className="kid-btn inline-flex min-h-[46px] shrink-0 items-center gap-1 rounded-full border-2 border-white bg-white px-3 py-1.5 font-display text-sm font-bold text-sky-900 whitespace-nowrap shadow-[0_4px_0_#7dd3fc] cursor-pointer focus-visible:outline-4 focus-visible:outline-white sm:min-h-[54px] sm:gap-1.5 sm:px-5 sm:text-base"
          aria-label="Go Back"
        >
          <ArrowLeft className="h-5 w-5 stroke-[2.8]" aria-hidden="true" />
          <span className="hidden min-[400px]:inline">Wapas</span>
        </button>

        <button
          type="button"
          onPointerDown={() => speakText('Home')}
          onClick={onHome}
          className={`kid-btn inline-flex min-h-[46px] shrink-0 items-center gap-1 rounded-full border-2 border-white px-3 py-1.5 font-display text-sm font-bold whitespace-nowrap cursor-pointer focus-visible:outline-4 focus-visible:outline-white sm:min-h-[54px] sm:gap-1.5 sm:px-5 sm:text-base ${accentClass}`}
          aria-label="Go Home"
        >
          <Home className="h-5 w-5 stroke-[2.8]" aria-hidden="true" />
          <span className="hidden min-[480px]:inline">Home</span>
        </button>
      </div>

      {/* Page Title */}
      <div className="min-w-0 flex-1 text-center">
        <h1 className="font-display truncate text-xl font-bold tracking-tight text-sky-950 drop-shadow-[0_2px_0_rgba(255,255,255,0.9)] sm:text-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="hidden truncate text-xs font-bold text-sky-900/80 sm:block sm:text-sm">
            {subtitle}
          </p>
        )}
      </div>

      {/* Right actions: optional stars + Sound toggle */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
        {rightSlot}
        <button
          type="button"
          onClick={onToggleMute}
          className={`kid-btn inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full border-2 border-white cursor-pointer focus-visible:outline-4 focus-visible:outline-white sm:h-[54px] sm:w-[54px] ${
            muted
              ? 'bg-slate-200 text-slate-600 shadow-[0_4px_0_#94a3b8]'
              : 'bg-white text-sky-700 shadow-[0_4px_0_#0284c7]'
          }`}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          title={muted ? 'Sound Off' : 'Sound On'}
        >
          {muted ? (
            <VolumeX className="h-6 w-6 stroke-[2.6]" aria-hidden="true" />
          ) : (
            <Volume2 className="h-6 w-6 stroke-[2.6]" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
