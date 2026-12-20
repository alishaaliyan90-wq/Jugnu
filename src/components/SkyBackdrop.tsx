export function SkyBackdrop() {
  return (
    <div className="no-print pointer-events-none fixed inset-0 overflow-hidden -z-10" aria-hidden="true">
      {/* Instant pure CSS sunny sky gradient — zero image loading */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #38bdf8 0%, #7dd3fc 42%, #bae6fd 70%, #dcfce7 90%, #86efac 100%)',
        }}
      />

      {/* Soft distant rolling hills in pure inline SVG */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="xMidYMax slice"
        className="absolute right-0 bottom-0 left-0 h-44 w-full sm:h-56"
      >
        <path
          d="M0 130 Q300 40 660 118 Q1040 35 1440 120 V240 H0 Z"
          fill="#86EFAC"
          opacity="0.7"
        />
        <path
          d="M0 165 Q360 95 760 155 Q1140 90 1440 158 V240 H0 Z"
          fill="#4ADE80"
          opacity="0.82"
        />
        <path
          d="M0 202 Q420 155 880 198 Q1200 155 1440 194 V240 H0 Z"
          fill="#22C55E"
          opacity="0.65"
        />
      </svg>

      {/* Soft drifting clouds */}
      <div className="absolute top-[7%] left-0 animate-cloud-1 opacity-90">
        <svg width="160" height="72" viewBox="0 0 160 72" fill="none">
          <path
            d="M36 62H128C144 62 154 52 154 40C154 29 145 20 134 19C130 8 119 2 107 4C98 5 91 11 87 18C81 12 72 10 63 13C52 16 44 25 43 36C29 36 18 44 18 53C18 59 26 62 36 62Z"
            fill="white"
            fillOpacity="0.9"
          />
        </svg>
      </div>
      <div className="absolute top-[18%] left-0 animate-cloud-2 opacity-80">
        <svg width="130" height="60" viewBox="0 0 160 72" fill="none">
          <path
            d="M36 62H128C144 62 154 52 154 40C154 29 145 20 134 19C130 8 119 2 107 4C98 5 91 11 87 18C81 12 72 10 63 13C52 16 44 25 43 36C29 36 18 44 18 53C18 59 26 62 36 62Z"
            fill="white"
            fillOpacity="0.88"
          />
        </svg>
      </div>
      <div className="absolute top-[34%] left-0 animate-cloud-3 opacity-65 hidden md:block">
        <svg width="110" height="50" viewBox="0 0 160 72" fill="none">
          <path
            d="M36 62H128C144 62 154 52 154 40C154 29 145 20 134 19C130 8 119 2 107 4C98 5 91 11 87 18C81 12 72 10 63 13C52 16 44 25 43 36C29 36 18 44 18 53C18 59 26 62 36 62Z"
            fill="white"
            fillOpacity="0.85"
          />
        </svg>
      </div>

      {/* Twinkling soft golden stars */}
      {[
        { top: '8%', left: '12%', size: 22, delay: '0s' },
        { top: '12%', left: '84%', size: 26, delay: '0.8s' },
        { top: '26%', left: '92%', size: 18, delay: '1.5s' },
        { top: '29%', left: '6%', size: 20, delay: '0.4s' },
        { top: '6%', left: '64%', size: 16, delay: '1.9s' },
        { top: '44%', left: '14%', size: 16, delay: '1.1s' },
      ].map((star, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="absolute animate-twinkle"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
        >
          <path
            d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z"
            fill="#FEF08A"
            stroke="#FACC15"
            strokeWidth="1.2"
          />
        </svg>
      ))}

      {/* Glowing gently drifting fireflies (Jugnu) */}
      {[
        { top: '16%', left: '22%', size: 16, delay: '0s', dur: '7s' },
        { top: '22%', left: '76%', size: 18, delay: '1.4s', dur: '6.2s' },
        { top: '52%', left: '9%', size: 14, delay: '2.2s', dur: '8s' },
        { top: '58%', left: '89%', size: 16, delay: '0.6s', dur: '7.4s' },
        { top: '76%', left: '18%', size: 14, delay: '3s', dur: '6.8s' },
        { top: '74%', left: '82%', size: 15, delay: '1.9s', dur: '7.8s' },
      ].map((fly, idx) => (
        <div
          key={idx}
          className="absolute animate-firefly"
          style={{
            top: fly.top,
            left: fly.left,
            width: fly.size,
            height: fly.size,
            animationDelay: fly.delay,
            animationDuration: fly.dur,
          }}
        >
          <div className="h-full w-full rounded-full bg-yellow-200 shadow-[0_0_16px_6px_rgba(254,240,138,0.95)]" />
        </div>
      ))}
    </div>
  );
}
