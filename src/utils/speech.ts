// Sweet, loving, zero-delay built-in browser speechSynthesis engine for Jugnu Kids
// - English: best sweet female English teacher voice (Google UK English Female / Microsoft Zira / Samantha type), en-GB
// - Urdu: best female Urdu voice (lang ur-PK). If unavailable on device, uses Hindi female voice (hi-IN)
//   so Urdu words sound natural and sweet — NEVER robotic English for Urdu when Urdu/Hindi voice exists!
// - Default tuning: pitch 1.15, rate 0.8 (slow, clear, warm, loving)
// - ZERO auto-voice: only speaks when a user explicitly clicks/taps
// - Cancels previous speech immediately and starts line 0 synchronously with zero delay

let audioCtx: AudioContext | null = null;
let cachedMuted: boolean | null = null;
let cachedEnVoice: SpeechSynthesisVoice | null = null;
let cachedUrVoice: SpeechSynthesisVoice | null = null;
let cachedHiVoice: SpeechSynthesisVoice | null = null;
let initialized = false;
let warmedUp = false;
let activeChainId = 0;
let pauseTimerId: number | null = null;

// Keep reference to current utterance so mobile browsers / Chromium don't garbage-collect it mid-sentence!
let currentUtteranceRef: SpeechSynthesisUtterance | null = null;

const MUTE_KEY = 'jugnu_kids_muted';

const ENGLISH_FEMALE_VOICES: { match: string; score: number }[] = [
  { match: 'google uk english female', score: 220 },
  { match: 'microsoft zira', score: 205 },
  { match: 'libby online (natural)', score: 195 },
  { match: 'sonia online (natural)', score: 194 },
  { match: 'hazel', score: 185 },
  { match: 'serena', score: 184 },
  { match: 'martha', score: 182 },
  { match: 'samantha', score: 180 },
  { match: 'kate', score: 178 },
  { match: 'moira', score: 176 },
  { match: 'karen', score: 174 },
  { match: 'tessa', score: 172 },
  { match: 'fiona', score: 170 },
  { match: 'veena', score: 168 },
  { match: 'aria online (natural)', score: 165 },
  { match: 'jenny online (natural)', score: 164 },
  { match: 'emma online (natural)', score: 162 },
  { match: 'susan', score: 158 },
  { match: 'allison', score: 156 },
  { match: 'ava', score: 155 },
  { match: 'catherine', score: 154 },
  { match: 'victoria', score: 152 },
  { match: 'heera', score: 150 },
  { match: 'amy', score: 146 },
  { match: 'joanna', score: 144 },
  { match: 'salli', score: 142 },
  { match: 'ivy', score: 140 },
  { match: 'google us english', score: 120 },
  { match: 'female', score: 110 },
];

const URDU_FEMALE_PATTERNS: { match: string; score: number }[] = [
  { match: 'uzma', score: 180 },
  { match: 'salma', score: 175 },
  { match: 'google اردو', score: 160 },
  { match: 'female', score: 120 },
  { match: 'natural', score: 80 },
  { match: 'neural', score: 75 },
];

const HINDI_FEMALE_PATTERNS: { match: string; score: number }[] = [
  { match: 'microsoft swara', score: 195 },
  { match: 'google हिन्दी', score: 190 },
  { match: 'microsoft kalpana', score: 185 },
  { match: 'lekha', score: 180 },
  { match: 'aditi', score: 175 },
  { match: 'ananya', score: 170 },
  { match: 'neerja', score: 165 },
  { match: 'female', score: 120 },
  { match: 'natural', score: 80 },
  { match: 'neural', score: 75 },
];

const AVOID_VOICE_PATTERNS = [
  'espeak',
  'compact',
  'fred',
  'ralph',
  'albert',
  'bad news',
  'bahh',
  'bells',
  'boing',
  'bubbles',
  'cellos',
  'deranged',
  'good news',
  'hysterical',
  'pipe organ',
  'trinoids',
  'whisper',
  'zarvox',
  'novelty',
  'google uk english male',
  'microsoft david',
  'microsoft mark',
  'microsoft george',
  'microsoft richard',
  'microsoft ryan',
  'microsoft guy',
  'microsoft eric',
  'daniel',
  'alex',
  'aaron',
  'arthur',
  'gordon',
  'oliver',
  'rishi',
  'ravi',
  'thomas',
  'asad',
  'salman',
  'madhur',
  'hemant',
  ' male',
  'man ',
];

function isAvoided(name: string): boolean {
  return AVOID_VOICE_PATTERNS.some((bad) => name.includes(bad));
}

function scoreEnglishVoice(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('en')) return -1000;

  let score = 0;
  if (voice.localService) score += 35;
  if (lang === 'en-gb') score += 30;
  else if (lang === 'en-us') score += 18;
  else if (lang === 'en-au') score += 14;
  else if (lang === 'en-in') score += 12;
  else score += 6;

  if (name.includes('enhanced') || name.includes('premium')) score += 22;
  if (name.includes('natural') || name.includes('neural')) score += 16;

  for (const entry of ENGLISH_FEMALE_VOICES) {
    if (name.includes(entry.match)) {
      score += entry.score;
      break;
    }
  }
  if (isAvoided(name)) score -= 300;
  return score;
}

function scoreUrduVoice(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('ur')) return -1000;

  let score = 40;
  if (voice.localService) score += 40;
  if (lang === 'ur-pk') score += 35;
  else if (lang === 'ur-in') score += 20;

  if (name.includes('enhanced') || name.includes('premium')) score += 25;
  if (name.includes('natural') || name.includes('neural')) score += 20;

  for (const entry of URDU_FEMALE_PATTERNS) {
    if (name.includes(entry.match)) {
      score += entry.score;
      break;
    }
  }
  if (isAvoided(name)) score -= 240;
  return score;
}

function scoreHindiVoice(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('hi')) return -1000;

  let score = 40;
  if (voice.localService) score += 40;
  if (lang === 'hi-in') score += 30;

  if (name.includes('enhanced') || name.includes('premium')) score += 25;
  if (name.includes('natural') || name.includes('neural')) score += 20;

  for (const entry of HINDI_FEMALE_PATTERNS) {
    if (name.includes(entry.match)) {
      score += entry.score;
      break;
    }
  }
  if (isAvoided(name)) score -= 240;
  return score;
}

export function loadAndCacheVoices(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;

    let bestEn: SpeechSynthesisVoice | null = null;
    let bestEnScore = -Infinity;
    let bestUr: SpeechSynthesisVoice | null = null;
    let bestUrScore = -Infinity;
    let bestHi: SpeechSynthesisVoice | null = null;
    let bestHiScore = -Infinity;

    for (const v of voices) {
      const enScore = scoreEnglishVoice(v);
      if (enScore > bestEnScore) {
        bestEnScore = enScore;
        bestEn = v;
      }
      const urScore = scoreUrduVoice(v);
      if (urScore > bestUrScore) {
        bestUrScore = urScore;
        bestUr = v;
      }
      const hiScore = scoreHindiVoice(v);
      if (hiScore > bestHiScore) {
        bestHiScore = hiScore;
        bestHi = v;
      }
    }

    if (bestEn && bestEnScore > -100) cachedEnVoice = bestEn;
    if (bestUr && bestUrScore > 0) cachedUrVoice = bestUr;
    if (bestHi && bestHiScore > 0) cachedHiVoice = bestHi;
  } catch {
    // Ignore locked environment errors
  }
}

export function hasNativeUrduVoice(): boolean {
  if (!cachedUrVoice) loadAndCacheVoices();
  return Boolean(cachedUrVoice);
}

export function initSpeech(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  if ('speechSynthesis' in window) {
    loadAndCacheVoices();
    try {
      window.speechSynthesis.onvoiceschanged = loadAndCacheVoices;
      window.speechSynthesis.addEventListener('voiceschanged', loadAndCacheVoices);
    } catch {
      // Ignore
    }
  }
}

// Silent zero-volume warm-up only — NEVER speaks aloud on load or gesture
export function warmUpSpeechOnGesture(): void {
  if (warmedUp || typeof window === 'undefined') return;
  warmedUp = true;
  loadAndCacheVoices();
  getAudioCtx();

  if ('speechSynthesis' in window) {
    try {
      const synth = window.speechSynthesis;
      if (synth.paused) synth.resume();
      const silent = new SpeechSynthesisUtterance('');
      silent.lang = cachedEnVoice ? cachedEnVoice.lang : 'en-GB';
      if (cachedEnVoice) silent.voice = cachedEnVoice;
      silent.volume = 0;
      synth.speak(silent);
    } catch {
      // Ignore
    }
  }
}

export function getIsMuted(): boolean {
  if (cachedMuted !== null) return cachedMuted;
  try {
    cachedMuted = localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    cachedMuted = false;
  }
  return cachedMuted;
}

export function setIsMuted(muted: boolean): void {
  cachedMuted = muted;
  try {
    localStorage.setItem(MUTE_KEY, muted ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
  if (muted) stopSpeaking();
}

function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, startOffset: number, duration: number, type: OscillatorType = 'sine', volume = 0.04) {
  if (getIsMuted()) return;
  const ctx = getAudioCtx();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio errors
  }
}

export function playTapChime(): void {
  playTone(659.25, 0, 0.05, 'sine', 0.03);
}

export function playCountPop(index: number): void {
  const scale = [392, 440, 493.88, 523.25, 587.33, 659.25, 783.99, 880, 987.77, 1046.5];
  playTone(scale[(index - 1) % scale.length], 0, 0.1, 'sine', 0.06);
}

export function playSuccessChime(): void {
  playTone(523.25, 0, 0.11, 'triangle', 0.07);
  playTone(659.25, 0.06, 0.11, 'triangle', 0.07);
  playTone(783.99, 0.12, 0.15, 'triangle', 0.08);
  playTone(1046.5, 0.2, 0.24, 'sine', 0.09);
}

export function playGentleTryAgain(): void {
  playTone(349.23, 0, 0.13, 'sine', 0.05);
  playTone(293.66, 0.08, 0.16, 'sine', 0.04);
}

function clearPendingPause(): void {
  if (pauseTimerId !== null) {
    window.clearTimeout(pauseTimerId);
    pauseTimerId = null;
  }
}

export function stopSpeaking(): void {
  activeChainId++;
  clearPendingPause();
  currentUtteranceRef = null;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}

export interface SpeakSegment {
  text: string;
  /** Optional Urdu script spoken when a native ur-PK female voice is installed */
  urduScript?: string;
  lang?: 'en-GB' | 'en-US' | 'ur-PK' | 'hi-IN';
  rate?: number;
  pitch?: number;
  pauseAfterMs?: number;
}

// Sweet loving female teacher voice defaults (requested: pitch 1.15, rate 0.8)
const TEACHER_PITCH = 1.15;
const TEACHER_RATE = 0.8;
const DEFAULT_BREATH_PAUSE_MS = 170;

/**
 * Instant sweet teacher speaker:
 * - Cancels previous speech & pending pause timer IMMEDIATELY
 * - Starts line 0 synchronously in the exact same function call (zero delay on tap!)
 * - English segments -> English female voice (en-GB)
 * - Urdu segments -> ur-PK female voice (urduScript if available), else Hindi female voice (hi-IN, Roman Urdu)
 *   — only uses English voice as a last resort if the device has neither Urdu nor Hindi voices.
 */
export function speakLines(segments: SpeakSegment[]): void {
  if (getIsMuted()) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  initSpeech();
  if (!cachedEnVoice || (!cachedUrVoice && !cachedHiVoice)) loadAndCacheVoices();

  const playable = segments
    .map((s) => ({ ...s, text: s.text.trim(), urduScript: s.urduScript?.trim() }))
    .filter((s) => s.text.length > 0 || (s.urduScript && s.urduScript.length > 0));

  if (!playable.length) return;

  const synth = window.speechSynthesis;
  const myChainId = ++activeChainId;
  clearPendingPause();

  try {
    synth.cancel();
    if (synth.paused) synth.resume();
  } catch {
    // Ignore
  }

  const speakAt = (idx: number) => {
    if (myChainId !== activeChainId || idx >= playable.length || getIsMuted()) {
      if (myChainId === activeChainId) currentUtteranceRef = null;
      return;
    }

    const seg = playable[idx];
    const wantsUrdu = seg.lang === 'ur-PK' || seg.lang === 'hi-IN';

    let utterText = seg.text;
    let voice: SpeechSynthesisVoice | null = cachedEnVoice;
    let langTag = cachedEnVoice ? cachedEnVoice.lang : 'en-GB';

    if (wantsUrdu) {
      if (cachedUrVoice) {
        // 1. Best: Native Urdu female voice (ur-PK) reading Urdu script when available
        voice = cachedUrVoice;
        langTag = cachedUrVoice.lang || 'ur-PK';
        utterText = seg.urduScript || seg.text;
      } else if (cachedHiVoice) {
        // 2. Fallback: Hindi female voice (hi-IN) reading Roman Urdu naturally!
        voice = cachedHiVoice;
        langTag = cachedHiVoice.lang || 'hi-IN';
        utterText = seg.text;
      } else {
        // 3. Last resort only when device has zero Urdu and zero Hindi voices
        voice = cachedEnVoice;
        langTag = cachedEnVoice ? cachedEnVoice.lang : 'en-GB';
        utterText = seg.text;
      }
    }

    const utter = new SpeechSynthesisUtterance(utterText);
    utter.lang = langTag;
    if (voice) utter.voice = voice;
    utter.rate = seg.rate ?? TEACHER_RATE;
    utter.pitch = seg.pitch ?? TEACHER_PITCH;
    utter.volume = 1;

    utter.onend = () => {
      if (myChainId !== activeChainId) return;
      if (idx + 1 >= playable.length) {
        currentUtteranceRef = null;
        return;
      }
      const breathMs = seg.pauseAfterMs ?? DEFAULT_BREATH_PAUSE_MS;
      pauseTimerId = window.setTimeout(() => {
        pauseTimerId = null;
        speakAt(idx + 1);
      }, breathMs);
    };

    utter.onerror = () => {
      if (myChainId !== activeChainId) return;
      currentUtteranceRef = null;
    };

    currentUtteranceRef = utter;
    try {
      synth.speak(utter);
    } catch {
      currentUtteranceRef = null;
    }
  };

  speakAt(0);
}

export function speakText(
  text: string,
  lang: 'en-GB' | 'en-US' | 'ur-PK' | 'hi-IN' = 'en-GB',
  rate = TEACHER_RATE,
  urduScript?: string
): void {
  speakLines([
    {
      text,
      urduScript,
      lang,
      rate,
      pitch: TEACHER_PITCH,
    },
  ]);
}

export function speakSequence(segments: SpeakSegment[]): void {
  speakLines(segments);
}

export function speakBilingual(englishText: string, urduRoman: string, urduScript?: string): void {
  speakLines([
    {
      text: englishText,
      lang: 'en-GB',
      rate: TEACHER_RATE,
      pitch: TEACHER_PITCH,
      pauseAfterMs: 190,
    },
    {
      text: urduRoman,
      urduScript,
      lang: 'ur-PK',
      rate: TEACHER_RATE,
      pitch: TEACHER_PITCH,
    },
  ]);
}

export function speakSweetPraise(followUp?: string, followUpUrdu?: { roman: string; script?: string }): void {
  const lines: SpeakSegment[] = [
    {
      text: 'Shabash!',
      urduScript: 'شاباش!',
      lang: 'ur-PK',
      rate: TEACHER_RATE,
      pitch: TEACHER_PITCH,
      pauseAfterMs: 150,
    },
    {
      text: 'Bohat Achay!',
      urduScript: 'بہت اچھے!',
      lang: 'ur-PK',
      rate: TEACHER_RATE,
      pitch: TEACHER_PITCH,
      pauseAfterMs: 190,
    },
  ];
  if (followUp && followUp.trim()) {
    lines.push({
      text: followUp.trim(),
      lang: 'en-GB',
      rate: TEACHER_RATE,
      pitch: TEACHER_PITCH,
      pauseAfterMs: followUpUrdu ? 170 : undefined,
    });
  }
  if (followUpUrdu) {
    lines.push({
      text: followUpUrdu.roman,
      urduScript: followUpUrdu.script,
      lang: 'ur-PK',
      rate: TEACHER_RATE,
      pitch: TEACHER_PITCH,
    });
  }
  speakLines(lines);
}

// Preload voices immediately when module loads (silent — NEVER speaks!)
if (typeof window !== 'undefined') {
  initSpeech();
}
