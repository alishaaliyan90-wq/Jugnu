export type PageId =
  | 'home'
  | 'abc'
  | 'numbers'
  | 'colors'
  | 'animals'
  | 'alifbay'
  | 'quiz'
  | 'tracing'
  | 'coloring'
  | 'rhymes'
  | 'shapes'
  | 'fruitsveggies'
  | 'bodyparts'
  | 'opposites'
  | 'daysmonths'
  | 'seasons'
  | 'findcolor';

export type TracingMode = 'abc' | 'numbers' | 'alifbay';

export type AnimalId = 'cat' | 'dog' | 'lion' | 'elephant' | 'cow' | 'goat' | 'duck' | 'monkey';

export interface AbcItem {
  letter: string;
  lower: string;
  word: string;
  urduRoman: string;
  urduScript: string;
  emoji: string;
  bg: string;
  shadow: string;
  text: string;
}

export interface NumberItem {
  value: number;
  urduDigit: string;
  word: string;
  urduRoman: string;
  urduScript: string;
  bg: string;
  shadow: string;
}

export interface ColorItem {
  id: string;
  name: string;
  urduRoman: string;
  urduScript: string;
  hex: string;
  shadow: string;
  darkText: boolean;
  example: string;
  exampleEmoji: string;
  needsBorder?: boolean;
}

export interface AnimalItem {
  id: AnimalId;
  name: string;
  urduRoman: string;
  urduScript: string;
  sound: string;
  bg: string;
  shadow: string;
  ring: string;
}

export interface AlifBayItem {
  letter: string;
  name: string;
  wordUrdu: string;
  wordRoman: string;
  phrase: string;
  english: string;
  emoji: string;
  customIcon?: 'anaar' | 'patang';
  bg: string;
  shadow: string;
}

export type QuizCategory = 'mix' | 'abc' | 'numbers' | 'colors' | 'animals' | 'alifbay';

export interface QuizOption {
  id: string;
  label: string;
  sublabel?: string;
  isUrdu?: boolean;
  colorHex?: string;
  animalId?: AnimalId;
  emoji?: string;
  bg: string;
  shadow: string;
  darkText?: boolean;
}

export interface QuizQuestion {
  id: string;
  category: Exclude<QuizCategory, 'mix'>;
  prompt: string;
  spokenPrompt: string;
  spokenUrdu?: string;
  spokenUrduScript?: string;
  correctId: string;
  correctSpoken: string;
  correctEnglish?: string;
  correctUrdu?: string;
  correctUrduScript?: string;
  options: QuizOption[];
}
