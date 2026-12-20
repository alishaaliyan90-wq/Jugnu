import { useMemo } from 'react';

interface CelebrationOverlayProps {
  active: boolean;
  seed: number;
}

const CONFETTI_COLORS = ['#F43F5E', '#FACC15', '#34D399', '#38BDF8', '#A78BFA', '#FB923C', '#F472B6'];

export function CelebrationOverlay({ active, seed }: CelebrationOverlayProps) {
  const pieces = useMemo(() => {
    if (!active) return [];
    return Array.from({ length: 34 }, (_, i) => {
      // Deterministic pseudo-random scatter per celebration trigger
      const x = ((i * 29 + seed * 17) % 94) + 3;
      const drift = (((i * 37 + seed * 13) % 140) - 70);
      const delay = (i % 9) * 0.06;
      const dur = 1.9 + (i % 6) * 0.22;
      const isStar = i % 3 === 0;
      const size = isStar ? 22 + (i % 3) * 8 : 12 + (i % 4) * 4;
      const color = CONFETTI_COLORS[(i + seed) % CONFETTI_COLORS.length];
      return { id: `${seed}-${i}`, x, drift, delay, dur, isStar, size, color };
    });
  }, [active, seed]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="animate-confetti absolute top-0"
          style={
            {
              left: `${p.x}%`,
              animationDelay: `${p.delay}s`,
              '--drift': `${p.drift}px`,
              '--dur': `${p.dur}s`,
            } as React.CSSProperties
          }
        >
          {p.isStar ? (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24">
              <path
                d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z"
                fill={p.color}
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
            </svg>
          ) : (
            <div
              className="rounded-sm"
              style={{
                width: p.size,
                height: p.size * 0.65,
                backgroundColor: p.color,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
