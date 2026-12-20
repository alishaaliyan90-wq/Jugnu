import { Home, Music, Palette, Trophy } from 'lucide-react';
import { PageId } from '../types';
import { speakText } from '../utils/speech';

interface BottomNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onHome: () => void;
}

interface NavItem {
  id: PageId;
  label: string;
  urdu: string;
  spoken: string;
  spokenLang: 'en-GB' | 'ur-PK';
  activeBg: string;
  activeText: string;
  icon: typeof Home;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    urdu: 'ہوم',
    spoken: 'Home',
    spokenLang: 'en-GB',
    activeBg: 'bg-sky-500 text-white shadow-[0_4px_0_#0369a1]',
    activeText: 'text-sky-700',
    icon: Home,
  },
  {
    id: 'quiz',
    label: 'Quiz',
    urdu: 'کوئز',
    spoken: 'Quiz Game',
    spokenLang: 'en-GB',
    activeBg: 'bg-violet-500 text-white shadow-[0_4px_0_#6d28d9]',
    activeText: 'text-violet-700',
    icon: Trophy,
  },
  {
    id: 'rhymes',
    label: 'Nazmen',
    urdu: 'نظمیں',
    spoken: 'Nazmen',
    spokenLang: 'ur-PK',
    activeBg: 'bg-indigo-500 text-white shadow-[0_4px_0_#3730a3]',
    activeText: 'text-indigo-700',
    icon: Music,
  },
  {
    id: 'coloring',
    label: 'Rang Bharna',
    urdu: 'رنگ بھرنا',
    spoken: 'Rang Bharna',
    spokenLang: 'ur-PK',
    activeBg: 'bg-rose-500 text-white shadow-[0_4px_0_#be123c]',
    activeText: 'text-rose-700',
    icon: Palette,
  },
];

export function BottomNav({ activePage, onNavigate, onHome }: BottomNavProps) {
  const handleSelect = (item: NavItem) => {
    if (item.id === 'home') {
      onHome();
    } else {
      onNavigate(item.id);
    }
  };

  return (
    <nav
      aria-label="Bottom Navigation"
      className="no-print fixed right-0 bottom-0 left-0 z-40 border-t-[3px] border-white bg-white/95 px-2 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] shadow-[0_-8px_28px_rgba(2,132,199,0.2)] backdrop-blur-md"
    >
      <div className="mx-auto grid max-w-2xl grid-cols-4 gap-1.5 sm:gap-3">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onPointerDown={() => {
                if (!isActive || item.id === 'home') {
                  speakText(item.spoken, item.spokenLang, 0.8, item.spokenLang === 'ur-PK' ? item.urdu : undefined);
                }
              }}
              onClick={() => handleSelect(item)}
              aria-current={isActive ? 'page' : undefined}
              className={`kid-btn flex min-h-[54px] flex-col items-center justify-center rounded-2xl px-1 py-1.5 cursor-pointer focus-visible:outline-4 focus-visible:outline-sky-500 ${
                isActive
                  ? item.activeBg
                  : 'bg-sky-50/70 text-sky-900 hover:bg-sky-100'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0 stroke-[2.6]" aria-hidden="true" />
              <span className="font-display mt-0.5 text-[11px] font-bold leading-none whitespace-nowrap sm:text-xs">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
