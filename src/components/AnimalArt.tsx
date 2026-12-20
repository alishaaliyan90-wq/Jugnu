import { AnimalId } from '../types';

interface AnimalArtProps {
  id: AnimalId;
  className?: string;
}

export function AnimalArt({ id, className = 'w-28 h-28' }: AnimalArtProps) {
  switch (id) {
    case 'cat':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Cute cat">
          <path d="M26 52 L20 16 L49 34 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="4" strokeLinejoin="round" />
          <path d="M94 52 L100 16 L71 34 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="4" strokeLinejoin="round" />
          <path d="M30 44 L26 24 L43 35 Z" fill="#FDBA74" />
          <path d="M90 44 L94 24 L77 35 Z" fill="#FDBA74" />
          <ellipse cx="60" cy="68" rx="40" ry="34" fill="#FBBF24" stroke="#78350F" strokeWidth="4" />
          <path d="M52 36 Q60 44 68 36" stroke="#D97706" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M46 42 Q60 51 74 42" stroke="#D97706" strokeWidth="4" strokeLinecap="round" fill="none" />
          <ellipse cx="38" cy="74" rx="8" ry="5" fill="#FB7185" opacity="0.55" />
          <ellipse cx="82" cy="74" rx="8" ry="5" fill="#FB7185" opacity="0.55" />
          <circle cx="44" cy="62" r="7" fill="#3B2314" />
          <circle cx="46" cy="59.5" r="2.5" fill="#FFFFFF" />
          <circle cx="76" cy="62" r="7" fill="#3B2314" />
          <circle cx="78" cy="59.5" r="2.5" fill="#FFFFFF" />
          <polygon points="54,70 66,70 60,77" fill="#F43F5E" />
          <path d="M50 81 Q55 87 60 77 Q65 87 70 81" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <line x1="16" y1="68" x2="36" y2="71" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <line x1="15" y1="78" x2="35" y2="77" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <line x1="104" y1="68" x2="84" y2="71" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <line x1="105" y1="78" x2="85" y2="77" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'dog':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Cute dog">
          <ellipse cx="22" cy="64" rx="14" ry="26" transform="rotate(14 22 64)" fill="#92400E" stroke="#451A03" strokeWidth="4" />
          <ellipse cx="98" cy="64" rx="14" ry="26" transform="rotate(-14 98 64)" fill="#92400E" stroke="#451A03" strokeWidth="4" />
          <circle cx="60" cy="60" r="36" fill="#D97706" stroke="#451A03" strokeWidth="4" />
          <ellipse cx="60" cy="74" rx="22" ry="17" fill="#FEF3C7" />
          <circle cx="45" cy="54" r="7" fill="#29150A" />
          <circle cx="47" cy="51.5" r="2.5" fill="#FFFFFF" />
          <circle cx="75" cy="54" r="7" fill="#29150A" />
          <circle cx="77" cy="51.5" r="2.5" fill="#FFFFFF" />
          <ellipse cx="60" cy="67" rx="9" ry="6.5" fill="#29150A" />
          <ellipse cx="62" cy="65" rx="2.8" ry="1.8" fill="#FFFFFF" opacity="0.6" />
          <path d="M51 77 Q60 88 69 77" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M55 81 Q60 95 65 81 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
        </svg>
      );

    case 'lion':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Cute lion">
          <circle cx="60" cy="60" r="49" fill="#B45309" stroke="#78350F" strokeWidth="4" />
          <circle cx="60" cy="60" r="44" fill="#D97706" />
          <circle cx="32" cy="34" r="12" fill="#FBBF24" stroke="#78350F" strokeWidth="4" />
          <circle cx="88" cy="34" r="12" fill="#FBBF24" stroke="#78350F" strokeWidth="4" />
          <circle cx="60" cy="62" r="32" fill="#FCD34D" stroke="#78350F" strokeWidth="4" />
          <ellipse cx="42" cy="70" rx="6.5" ry="4" fill="#FB7185" opacity="0.55" />
          <ellipse cx="78" cy="70" rx="6.5" ry="4" fill="#FB7185" opacity="0.55" />
          <circle cx="46" cy="56" r="6.5" fill="#3B2314" />
          <circle cx="48" cy="54" r="2.2" fill="#FFFFFF" />
          <circle cx="74" cy="56" r="6.5" fill="#3B2314" />
          <circle cx="76" cy="54" r="2.2" fill="#FFFFFF" />
          <path d="M52 65 L68 65 Q60 75 52 65 Z" fill="#78350F" />
          <path d="M49 77 Q55 83 60 74 Q65 83 71 77" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'elephant':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Cute elephant">
          <ellipse cx="26" cy="60" rx="22" ry="28" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="4" />
          <ellipse cx="26" cy="60" rx="13" ry="18" fill="#BFDBFE" />
          <ellipse cx="94" cy="60" rx="22" ry="28" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="4" />
          <ellipse cx="94" cy="60" rx="13" ry="18" fill="#BFDBFE" />
          <circle cx="60" cy="58" r="32" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="4" />
          <circle cx="46" cy="52" r="6" fill="#1E293B" />
          <circle cx="48" cy="50" r="2.2" fill="#FFFFFF" />
          <circle cx="74" cy="52" r="6" fill="#1E293B" />
          <circle cx="76" cy="50" r="2.2" fill="#FFFFFF" />
          <ellipse cx="40" cy="64" rx="5.5" ry="3.5" fill="#F472B6" opacity="0.6" />
          <ellipse cx="80" cy="64" rx="5.5" ry="3.5" fill="#F472B6" opacity="0.6" />
          <path
            d="M49 64 Q60 60 71 64 L70 92 Q70 105 56 105 Q46 105 46 95 Q46 89 52 89"
            fill="#93C5FD"
            stroke="#1E3A8A"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="54" y1="74" x2="66" y2="74" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
          <line x1="53" y1="83" x2="66" y2="83" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'cow':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Cute cow">
          <path d="M36 32 Q28 14 44 22" fill="#FDE68A" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M84 32 Q92 14 76 22" fill="#FDE68A" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="22" cy="46" rx="14" ry="8" transform="rotate(-18 22 46)" fill="#FFFFFF" stroke="#1F2937" strokeWidth="4" />
          <ellipse cx="98" cy="46" rx="14" ry="8" transform="rotate(18 98 46)" fill="#FFFFFF" stroke="#1F2937" strokeWidth="4" />
          <rect x="26" y="28" width="68" height="66" rx="30" fill="#FFFFFF" stroke="#1F2937" strokeWidth="4" />
          <path d="M32 38 Q48 26 56 46 Q42 58 29 48 Z" fill="#1F2937" />
          <ellipse cx="82" cy="54" rx="10" ry="12" fill="#1F2937" />
          <circle cx="45" cy="58" r="6.5" fill="#111827" />
          <circle cx="47" cy="56" r="2.2" fill="#FFFFFF" />
          <circle cx="75" cy="58" r="6.5" fill="#111827" />
          <circle cx="77" cy="56" r="2.2" fill="#FFFFFF" />
          <rect x="30" y="68" width="60" height="30" rx="15" fill="#FDA4AF" stroke="#1F2937" strokeWidth="4" />
          <circle cx="47" cy="83" r="4.5" fill="#881337" />
          <circle cx="73" cy="83" r="4.5" fill="#881337" />
        </svg>
      );

    case 'goat':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Cute goat">
          <path d="M40 34 Q30 12 22 22 Q28 28 36 38" fill="#D6D3D1" stroke="#44403C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M80 34 Q90 12 98 22 Q92 28 84 38" fill="#D6D3D1" stroke="#44403C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="22" cy="52" rx="14" ry="7" transform="rotate(24 22 52)" fill="#F5F5F4" stroke="#44403C" strokeWidth="4" />
          <ellipse cx="98" cy="52" rx="14" ry="7" transform="rotate(-24 98 52)" fill="#F5F5F4" stroke="#44403C" strokeWidth="4" />
          <path d="M51 94 L60 112 L69 94 Z" fill="#E7E5E4" stroke="#44403C" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M30 50 Q30 28 60 28 Q90 28 90 50 L84 82 Q82 98 60 98 Q38 98 36 82 Z" fill="#FAFAF9" stroke="#44403C" strokeWidth="4" />
          <circle cx="46" cy="58" r="6" fill="#292524" />
          <circle cx="48" cy="56" r="2.2" fill="#FFFFFF" />
          <circle cx="74" cy="58" r="6" fill="#292524" />
          <circle cx="76" cy="56" r="2.2" fill="#FFFFFF" />
          <ellipse cx="60" cy="76" rx="10" ry="6" fill="#FDA4AF" />
          <path d="M52 84 Q60 91 68 84" stroke="#44403C" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'duck':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Cute duck">
          <path d="M52 24 Q60 12 66 24" stroke="#D97706" strokeWidth="5" strokeLinecap="round" fill="none" />
          <ellipse cx="60" cy="64" rx="37" ry="34" fill="#FDE047" stroke="#A16207" strokeWidth="4" />
          <ellipse cx="38" cy="66" rx="7" ry="4.5" fill="#FB7185" opacity="0.55" />
          <ellipse cx="82" cy="66" rx="7" ry="4.5" fill="#FB7185" opacity="0.55" />
          <circle cx="43" cy="54" r="6.5" fill="#1F2937" />
          <circle cx="45" cy="52" r="2.2" fill="#FFFFFF" />
          <circle cx="77" cy="54" r="6.5" fill="#1F2937" />
          <circle cx="79" cy="52" r="2.2" fill="#FFFFFF" />
          <ellipse cx="60" cy="69" rx="17" ry="11" fill="#FB923C" stroke="#9A3412" strokeWidth="4" />
          <path d="M47 69 Q60 76 73 69" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="53" cy="65" r="2" fill="#9A3412" />
          <circle cx="67" cy="65" r="2" fill="#9A3412" />
        </svg>
      );

    case 'monkey':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Cute monkey">
          <circle cx="22" cy="56" r="14" fill="#92400E" stroke="#451A03" strokeWidth="4" />
          <circle cx="22" cy="56" r="8" fill="#FDE68A" />
          <circle cx="98" cy="56" r="14" fill="#92400E" stroke="#451A03" strokeWidth="4" />
          <circle cx="98" cy="56" r="8" fill="#FDE68A" />
          <circle cx="60" cy="60" r="35" fill="#92400E" stroke="#451A03" strokeWidth="4" />
          <path
            d="M35 54 Q35 38 49 38 Q56 38 60 46 Q64 38 71 38 Q85 38 85 54 Q85 65 78 68 Q84 74 82 82 Q78 92 60 92 Q42 92 38 82 Q36 74 42 68 Q35 65 35 54 Z"
            fill="#FDE68A"
          />
          <circle cx="48" cy="54" r="6" fill="#29150A" />
          <circle cx="50" cy="52" r="2.2" fill="#FFFFFF" />
          <circle cx="72" cy="54" r="6" fill="#29150A" />
          <circle cx="74" cy="52" r="2.2" fill="#FFFFFF" />
          <ellipse cx="42" cy="68" rx="5" ry="3.5" fill="#FB7185" opacity="0.55" />
          <ellipse cx="78" cy="68" rx="5" ry="3.5" fill="#FB7185" opacity="0.55" />
          <circle cx="56" cy="68" r="2.5" fill="#78350F" />
          <circle cx="64" cy="68" r="2.5" fill="#78350F" />
          <path d="M47 76 Q60 88 73 76" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );
  }
}

export function AnaarIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} role="img" aria-label="Pomegranate Anaar">
      <path d="M31 20 L27 9 L36 16 L40 7 L44 16 L53 9 L49 20 Z" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="40" cy="46" r="27" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3.5" />
      <path d="M25 36 Q28 28 36 26" stroke="#FCA5A5" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      <circle cx="48" cy="52" r="4" fill="#991B1B" opacity="0.45" />
      <circle cx="54" cy="44" r="3" fill="#FCA5A5" opacity="0.5" />
      <circle cx="34" cy="56" r="3.5" fill="#991B1B" opacity="0.35" />
    </svg>
  );
}

export function PatangIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} role="img" aria-label="Kite Patang">
      <path d="M40 58 Q30 66 42 74 Q50 78 38 78" stroke="#1E293B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <polygon points="40,8 68,36 40,60 12,36" fill="#FACC15" stroke="#92400E" strokeWidth="3.5" strokeLinejoin="round" />
      <polygon points="40,8 68,36 40,36" fill="#FB7185" />
      <polygon points="12,36 40,36 40,60" fill="#38BDF8" />
      <line x1="40" y1="8" x2="40" y2="60" stroke="#78350F" strokeWidth="2.8" />
      <path d="M12 36 Q40 24 68 36" stroke="#78350F" strokeWidth="2.8" fill="none" />
      <polygon points="34,60 46,60 40,68" fill="#F43F5E" stroke="#9F1239" strokeWidth="2" />
    </svg>
  );
}
