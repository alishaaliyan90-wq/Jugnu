import { SpeakSegment, speakLines } from './speech';

const URDU_LETTER_NAMES: Record<string, string> = {
  'آ': 'Alif Mad',
  'ا': 'Alif',
  'أ': 'Alif',
  'ب': 'Bay',
  'پ': 'Pay',
  'ت': 'Tay',
  'ٹ': 'Ttay',
  'ث': 'Say',
  'ج': 'Jeem',
  'چ': 'Chay',
  'ح': 'Hay',
  'خ': 'Khay',
  'د': 'Daal',
  'ڈ': 'Ddaal',
  'ذ': 'Zaal',
  'ر': 'Ray',
  'ڑ': 'Rray',
  'ز': 'Zay',
  'ژ': 'Zhay',
  'س': 'Seen',
  'ش': 'Sheen',
  'ص': 'Saad',
  'ض': 'Zaad',
  'ط': 'Toy',
  'ظ': 'Zoy',
  'ع': 'Ain',
  'غ': 'Ghain',
  'ف': 'Fay',
  'ق': 'Qaaf',
  'ک': 'Kaaf',
  'ك': 'Kaaf',
  'گ': 'Gaaf',
  'ل': 'Laam',
  'م': 'Meem',
  'ن': 'Noon',
  'ں': 'Noon Ghunna',
  'و': 'Wao',
  'ہ': 'Hay',
  'ھ': 'Hay',
  'ۃ': 'Hay',
  'ء': 'Hamza',
  'ئ': 'Hamza',
  'ی': 'Yay',
  'ے': 'Bari Yay',
};

export interface UrduSpellingInfo {
  letters: string[];
  glyphDisplay: string;
  namesDisplay: string;
  namesSpoken: string;
}

export function getEnglishSpelling(word: string): { display: string; spoken: string } {
  const words = word
    .trim()
    .split(/[\s/]+/)
    .filter(Boolean);

  const cleanGroups = words.map((w) =>
    w
      .replace(/[^A-Za-z]/g, '')
      .toUpperCase()
      .split('')
  );

  const display = cleanGroups
    .filter((g) => g.length > 0)
    .map((g) => g.join('-'))
    .join('  ');

  const spoken = cleanGroups
    .filter((g) => g.length > 0)
    .map((g) => g.join(', '))
    .join(' ');

  return { display, spoken };
}

export function getUrduSpelling(urduText: string): UrduSpellingInfo {
  const cleaned = urduText.trim().split('/')[0].trim();
  const letters: string[] = [];
  const names: string[] = [];

  for (const ch of Array.from(cleaned)) {
    const letterName = URDU_LETTER_NAMES[ch];
    if (letterName) {
      letters.push(ch);
      names.push(letterName);
    }
  }

  return {
    letters,
    glyphDisplay: letters.join(' - '),
    namesDisplay: names.join(' · '),
    namesSpoken: names.join(', '),
  };
}

/**
 * Speaks SHORT separate lines one by one via onend so line 1 starts INSTANTLY (< 0.5s):
 * 1. "Apple"  (starts immediately!)
 * 2. "A, P, P, L, E"
 * 3. "Seb"
 * 4. "Seen, Yay, Bay"
 */
export function speakWordWithSpelling(
  englishWord: string,
  urduRoman?: string,
  urduScript?: string,
  prefixEnglish?: string
): void {
  const enSpell = getEnglishSpelling(englishWord);
  const lines: SpeakSegment[] = [];

  // Line 1 starts instantaneously (< 0.5s) in sweet en-GB female teacher voice
  lines.push({
    text: prefixEnglish ? `${prefixEnglish} ${englishWord}` : englishWord,
    lang: 'en-GB',
    rate: 0.8,
    pitch: 1.15,
    pauseAfterMs: 180,
  });

  if (enSpell.spoken) {
    lines.push({
      text: enSpell.spoken,
      lang: 'en-GB',
      rate: 0.8,
      pitch: 1.15,
      pauseAfterMs: 220,
    });
  }

  if (urduRoman && urduScript) {
    const primaryUrduRoman = urduRoman.split('/')[0].trim();
    const primaryUrduScript = urduScript.split('/')[0].trim();
    const urSpell = getUrduSpelling(primaryUrduScript);
    lines.push({
      text: primaryUrduRoman,
      urduScript: primaryUrduScript,
      lang: 'ur-PK',
      rate: 0.8,
      pitch: 1.15,
      pauseAfterMs: 180,
    });
    if (urSpell.namesSpoken) {
      lines.push({
        text: urSpell.namesSpoken,
        urduScript: urSpell.letters.join('، '),
        lang: 'ur-PK',
        rate: 0.8,
        pitch: 1.15,
      });
    }
  } else if (urduRoman) {
    lines.push({
      text: urduRoman,
      lang: 'ur-PK',
      rate: 0.8,
      pitch: 1.15,
    });
  }

  speakLines(lines);
}
