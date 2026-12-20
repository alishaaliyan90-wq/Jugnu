import { useState } from 'react';
import { Eraser, Volume2 } from 'lucide-react';
import { CelebrationOverlay } from '../components/CelebrationOverlay';
import { TopNav } from '../components/TopNav';
import { playSuccessChime, playTapChime, speakBilingual, speakSweetPraise, speakText } from '../utils/speech';

interface ColoringPageProps {
  onHome: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

const PALETTE = [
  { id: 'red', name: 'Red', urdu: 'Lal', hex: '#EF4444' },
  { id: 'orange', name: 'Orange', urdu: 'Narangi', hex: '#FB923C' },
  { id: 'yellow', name: 'Yellow', urdu: 'Peela', hex: '#FACC15' },
  { id: 'green', name: 'Green', urdu: 'Sabz', hex: '#22C55E' },
  { id: 'teal', name: 'Teal', urdu: 'Firozi', hex: '#14B8A6' },
  { id: 'blue', name: 'Blue', urdu: 'Neela', hex: '#3B82F6' },
  { id: 'purple', name: 'Purple', urdu: 'Jamni', hex: '#8B5CF6' },
  { id: 'pink', name: 'Pink', urdu: 'Gulabi', hex: '#F472B6' },
  { id: 'brown', name: 'Brown', urdu: 'Bhoora', hex: '#A16207' },
  { id: 'white', name: 'Eraser', urdu: 'Safed', hex: '#FFFFFF' },
];

type PictureId = 'butterfly' | 'flower' | 'fish' | 'icecream' | 'sun' | 'rocket';

const PICTURES: { id: PictureId; label: string; emoji: string; totalParts: number }[] = [
  { id: 'butterfly', label: 'Butterfly', emoji: '🦋', totalParts: 7 },
  { id: 'flower', label: 'Flower', emoji: '🌸', totalParts: 8 },
  { id: 'fish', label: 'Fish', emoji: '🐟', totalParts: 6 },
  { id: 'icecream', label: 'Ice Cream', emoji: '🍦', totalParts: 5 },
  { id: 'sun', label: 'Sun & Cloud', emoji: '🌤️', totalParts: 5 },
  { id: 'rocket', label: 'Rocket', emoji: '🚀', totalParts: 6 },
];

export function ColoringPage({ onHome, muted, onToggleMute }: ColoringPageProps) {
  const [pictureId, setPictureId] = useState<PictureId>('butterfly');
  const [selectedColor, setSelectedColor] = useState(PALETTE[0]);
  const [fills, setFills] = useState<Record<string, string>>({});
  const [celebrate, setCelebrate] = useState(false);
  const [seed, setSeed] = useState(0);

  const currentPic = PICTURES.find((p) => p.id === pictureId) ?? PICTURES[0];

  const getFill = (part: string) => fills[part] || '#FFFFFF';

  const paintPart = (part: string) => {
    const next = { ...fills, [part]: selectedColor.hex };
    setFills(next);

    const coloredCount = Object.values(next).filter((c) => c !== '#FFFFFF').length;
    if (coloredCount >= currentPic.totalParts && !celebrate) {
      speakSweetPraise(`Beautiful ${currentPic.label}!`);
      playSuccessChime();
      setCelebrate(true);
      setSeed((s) => s + 1);
    } else {
      playTapChime();
    }
  };

  const speakPicture = (pic: (typeof PICTURES)[number]) => {
    speakText(`Color the ${pic.label}!`);
  };

  const switchPicture = (pic: (typeof PICTURES)[number]) => {
    setPictureId(pic.id);
    setFills({});
    setCelebrate(false);
  };

  const handleClear = () => {
    setFills({});
    setCelebrate(false);
    playTapChime();
  };

  const speakSwatch = (swatch: (typeof PALETTE)[number]) => {
    if (swatch.id === 'white') {
      speakText('Eraser');
    } else {
      speakBilingual(swatch.name, swatch.urdu);
    }
  };

  const stroke = '#1E293B';

  return (
    <div className="min-h-screen pb-14">
      <CelebrationOverlay active={celebrate} seed={seed} />

      <TopNav
        title="Coloring"
        subtitle="Pick a color and tap any part!"
        onHome={onHome}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-4 pt-2 sm:px-6">
        {/* Picture picker */}
        <div className="flex w-full flex-wrap items-center justify-center gap-2.5">
          {PICTURES.map((pic) => (
            <button
              key={pic.id}
              type="button"
              onPointerDown={() => speakPicture(pic)}
              onClick={(e) => {
                switchPicture(pic);
                if (e.detail === 0) speakPicture(pic);
              }}
              className={`kid-btn inline-flex items-center gap-2 rounded-full border-4 px-4 py-2 font-display text-base font-bold cursor-pointer sm:text-lg ${
                pictureId === pic.id
                  ? 'border-white bg-pink-500 text-white shadow-[0_4px_0_#9d174d]'
                  : 'border-white/80 bg-white/90 text-sky-900 shadow-[0_4px_0_#bae6fd]'
              }`}
            >
              <span aria-hidden="true">{pic.emoji}</span>
              <span>{pic.label}</span>
            </button>
          ))}
        </div>

        {/* Big coloring canvas card */}
        <section className="flex w-full flex-col items-center rounded-[2.5rem] border-[6px] border-white bg-white/95 p-4 shadow-[0_14px_38px_rgba(2,132,199,0.2)] sm:p-7">
          {celebrate && (
            <div className="animate-pop-in mb-3 rounded-full bg-emerald-500 px-6 py-2 font-display text-2xl font-bold text-white shadow-md">
              Shabash! So pretty! ⭐
            </div>
          )}

          {/* Tap-to-fill crisp SVG coloring art */}
          <div className="flex h-[280px] w-full max-w-[440px] items-center justify-center sm:h-[340px]">
            <svg viewBox="0 0 320 260" className="h-full w-full select-none">
              {pictureId === 'butterfly' && (
                <g stroke={stroke} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
                  <ellipse cx="98" cy="92" rx="64" ry="52" fill={getFill('lw1')} onPointerDown={() => paintPart('lw1')} className="cursor-pointer transition-colors" />
                  <ellipse cx="222" cy="92" rx="64" ry="52" fill={getFill('rw1')} onPointerDown={() => paintPart('rw1')} className="cursor-pointer transition-colors" />
                  <ellipse cx="108" cy="176" rx="46" ry="42" fill={getFill('lw2')} onPointerDown={() => paintPart('lw2')} className="cursor-pointer transition-colors" />
                  <ellipse cx="212" cy="176" rx="46" ry="42" fill={getFill('rw2')} onPointerDown={() => paintPart('rw2')} className="cursor-pointer transition-colors" />
                  <circle cx="96" cy="92" r="22" fill={getFill('dotL')} onPointerDown={() => paintPart('dotL')} className="cursor-pointer transition-colors" />
                  <circle cx="224" cy="92" r="22" fill={getFill('dotR')} onPointerDown={() => paintPart('dotR')} className="cursor-pointer transition-colors" />
                  <rect x="142" y="54" width="36" height="156" rx="18" fill={getFill('body')} onPointerDown={() => paintPart('body')} className="cursor-pointer transition-colors" />
                  <path d="M150 56 Q130 24 114 22" fill="none" />
                  <path d="M170 56 Q190 24 206 22" fill="none" />
                  <circle cx="152" cy="82" r="4" fill={stroke} />
                  <circle cx="168" cy="82" r="4" fill={stroke} />
                  <path d="M152 96 Q160 104 168 96" fill="none" />
                </g>
              )}

              {pictureId === 'flower' && (
                <g stroke={stroke} strokeWidth="5" strokeLinejoin="round">
                  <rect x="150" y="140" width="20" height="96" rx="10" fill={getFill('stem')} onPointerDown={() => paintPart('stem')} className="cursor-pointer" />
                  <ellipse cx="122" cy="196" rx="32" ry="14" transform="rotate(-22 122 196)" fill={getFill('leafL')} onPointerDown={() => paintPart('leafL')} className="cursor-pointer" />
                  <ellipse cx="198" cy="196" rx="32" ry="14" transform="rotate(22 198 196)" fill={getFill('leafR')} onPointerDown={() => paintPart('leafR')} className="cursor-pointer" />
                  <circle cx="160" cy="54" r="30" fill={getFill('p1')} onPointerDown={() => paintPart('p1')} className="cursor-pointer" />
                  <circle cx="206" cy="94" r="30" fill={getFill('p2')} onPointerDown={() => paintPart('p2')} className="cursor-pointer" />
                  <circle cx="186" cy="144" r="30" fill={getFill('p3')} onPointerDown={() => paintPart('p3')} className="cursor-pointer" />
                  <circle cx="134" cy="144" r="30" fill={getFill('p4')} onPointerDown={() => paintPart('p4')} className="cursor-pointer" />
                  <circle cx="114" cy="94" r="30" fill={getFill('p5')} onPointerDown={() => paintPart('p5')} className="cursor-pointer" />
                  <circle cx="160" cy="104" r="34" fill={getFill('center')} onPointerDown={() => paintPart('center')} className="cursor-pointer" />
                  <circle cx="149" cy="98" r="4" fill={stroke} />
                  <circle cx="171" cy="98" r="4" fill={stroke} />
                  <path d="M148 112 Q160 122 172 112" fill="none" />
                </g>
              )}

              {pictureId === 'fish' && (
                <g stroke={stroke} strokeWidth="5" strokeLinejoin="round">
                  <polygon points="215,130 292,76 292,184" fill={getFill('tail')} onPointerDown={() => paintPart('tail')} className="cursor-pointer" />
                  <path d="M126 70 Q158 26 196 74 Z" fill={getFill('topFin')} onPointerDown={() => paintPart('topFin')} className="cursor-pointer" />
                  <path d="M132 184 Q158 228 192 184 Z" fill={getFill('botFin')} onPointerDown={() => paintPart('botFin')} className="cursor-pointer" />
                  <ellipse cx="145" cy="130" rx="95" ry="62" fill={getFill('body')} onPointerDown={() => paintPart('body')} className="cursor-pointer" />
                  <path d="M122 72 Q146 130 122 188" fill="none" />
                  <path d="M168 74 Q190 130 168 186" fill={getFill('stripe')} onPointerDown={() => paintPart('stripe')} className="cursor-pointer" />
                  <circle cx="88" cy="116" r="14" fill="#FFFFFF" />
                  <circle cx="84" cy="116" r="6" fill={stroke} />
                  <circle cx="40" cy="86" r="10" fill={getFill('bubble')} onPointerDown={() => paintPart('bubble')} className="cursor-pointer" />
                </g>
              )}

              {pictureId === 'icecream' && (
                <g stroke={stroke} strokeWidth="5" strokeLinejoin="round">
                  <polygon points="104,132 216,132 160,248" fill={getFill('cone')} onPointerDown={() => paintPart('cone')} className="cursor-pointer" />
                  <circle cx="132" cy="118" r="36" fill={getFill('s1')} onPointerDown={() => paintPart('s1')} className="cursor-pointer" />
                  <circle cx="188" cy="118" r="36" fill={getFill('s2')} onPointerDown={() => paintPart('s2')} className="cursor-pointer" />
                  <circle cx="160" cy="78" r="40" fill={getFill('s3')} onPointerDown={() => paintPart('s3')} className="cursor-pointer" />
                  <circle cx="160" cy="30" r="16" fill={getFill('cherry')} onPointerDown={() => paintPart('cherry')} className="cursor-pointer" />
                </g>
              )}

              {pictureId === 'sun' && (
                <g stroke={stroke} strokeWidth="5" strokeLinejoin="round">
                  <circle cx="128" cy="108" r="56" fill={getFill('sun')} onPointerDown={() => paintPart('sun')} className="cursor-pointer" />
                  <polygon points="128,16 140,42 116,42" fill={getFill('r1')} onPointerDown={() => paintPart('r1')} className="cursor-pointer" />
                  <polygon points="212,62 192,82 180,62" fill={getFill('r2')} onPointerDown={() => paintPart('r2')} className="cursor-pointer" />
                  <polygon points="44,62 76,62 64,82" fill={getFill('r3')} onPointerDown={() => paintPart('r3')} className="cursor-pointer" />
                  <path
                    d="M126 218 H248 C272 218 288 202 288 182 C288 164 274 148 256 146 C250 124 230 110 208 114 C192 116 179 128 174 142 C164 136 150 134 138 140 C122 148 112 164 114 182 C98 186 90 198 94 210 C98 216 112 218 126 218 Z"
                    fill={getFill('cloud')}
                    onPointerDown={() => paintPart('cloud')}
                    className="cursor-pointer"
                  />
                </g>
              )}

              {pictureId === 'rocket' && (
                <g stroke={stroke} strokeWidth="5" strokeLinejoin="round">
                  <polygon points="160,18 208,82 112,82" fill={getFill('nose')} onPointerDown={() => paintPart('nose')} className="cursor-pointer" />
                  <polygon points="112,148 72,202 112,194" fill={getFill('finL')} onPointerDown={() => paintPart('finL')} className="cursor-pointer" />
                  <polygon points="208,148 248,202 208,194" fill={getFill('finR')} onPointerDown={() => paintPart('finR')} className="cursor-pointer" />
                  <rect x="112" y="82" width="96" height="114" rx="14" fill={getFill('body')} onPointerDown={() => paintPart('body')} className="cursor-pointer" />
                  <circle cx="160" cy="134" r="26" fill={getFill('window')} onPointerDown={() => paintPart('window')} className="cursor-pointer" />
                  <polygon points="134,196 186,196 160,248" fill={getFill('flame')} onPointerDown={() => paintPart('flame')} className="cursor-pointer" />
                </g>
              )}
            </svg>
          </div>

          {/* Juicy color palette */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {PALETTE.map((swatch) => {
              const active = selectedColor.id === swatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onPointerDown={() => {
                    setSelectedColor(swatch);
                    speakSwatch(swatch);
                  }}
                  onClick={(e) => {
                    if (e.detail === 0) {
                      setSelectedColor(swatch);
                      speakSwatch(swatch);
                    }
                  }}
                  style={{ backgroundColor: swatch.hex }}
                  className={`kid-btn flex h-14 w-14 items-center justify-center rounded-full border-4 cursor-pointer sm:h-16 sm:w-16 ${
                    active
                      ? 'scale-110 border-sky-950 ring-4 ring-yellow-300'
                      : swatch.id === 'white'
                        ? 'border-slate-300'
                        : 'border-white'
                  } shadow-[0_5px_0_rgba(15,23,42,0.22)]`}
                  aria-label={swatch.name}
                  title={swatch.name}
                >
                  {swatch.id === 'white' && (
                    <Eraser className="h-6 w-6 text-slate-700" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleClear}
              className="kid-btn inline-flex min-h-[54px] items-center gap-2 rounded-full bg-rose-500 px-6 font-display text-lg font-bold text-white shadow-[0_5px_0_#9f1239] cursor-pointer"
            >
              <Eraser className="h-5 w-5" />
              <span>Clear</span>
            </button>

            <button
              type="button"
              onPointerDown={() =>
                selectedColor.id === 'white'
                  ? speakText('Eraser')
                  : speakBilingual(selectedColor.name, selectedColor.urdu)
              }
              onClick={(e) => {
                if (e.detail === 0) {
                  if (selectedColor.id === 'white') speakText('Eraser');
                  else speakBilingual(selectedColor.name, selectedColor.urdu);
                }
              }}
              className="kid-btn inline-flex min-h-[54px] items-center gap-2 rounded-full bg-amber-400 px-6 font-display text-lg font-bold text-amber-950 shadow-[0_5px_0_#b45309] cursor-pointer"
            >
              <Volume2 className="h-5 w-5" />
              <span>Color: {selectedColor.name}</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
