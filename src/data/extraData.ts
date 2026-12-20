// Clean bilingual datasets for Shapes, Fruits & Vegetables, Body Parts, Opposites, Days & Months, Seasons, Rhymes, and Stories

export interface ShapeItem {
  id: 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'heart' | 'oval';
  name: string;
  urduRoman: string;
  urduScript: string;
  example: string;
  exampleEmoji: string;
  fill: string;
  stroke: string;
  bg: string;
  shadow: string;
}

export const SHAPE_ITEMS: ShapeItem[] = [
  { id: 'circle', name: 'Circle', urduRoman: 'Gol Dairah', urduScript: 'گول دائرہ', example: 'Sun', exampleEmoji: '☀️', fill: '#F43F5E', stroke: '#9F1239', bg: 'bg-rose-50', shadow: 'shadow-[0_7px_0_#e11d48]' },
  { id: 'square', name: 'Square', urduRoman: 'Murabba', urduScript: 'مربع', example: 'Window', exampleEmoji: '🪟', fill: '#3B82F6', stroke: '#1E40AF', bg: 'bg-blue-50', shadow: 'shadow-[0_7px_0_#2563eb]' },
  { id: 'triangle', name: 'Triangle', urduRoman: 'Musallas / Tikon', urduScript: 'مثلث', example: 'Pizza Slice', exampleEmoji: '🍕', fill: '#F59E0B', stroke: '#92400E', bg: 'bg-amber-50', shadow: 'shadow-[0_7px_0_#d97706]' },
  { id: 'rectangle', name: 'Rectangle', urduRoman: 'Mustateel', urduScript: 'مستطیل', example: 'Door', exampleEmoji: '🚪', fill: '#10B981', stroke: '#065F46', bg: 'bg-emerald-50', shadow: 'shadow-[0_7px_0_#059669]' },
  { id: 'heart', name: 'Heart', urduRoman: 'Dil', urduScript: 'دل', example: 'Love', exampleEmoji: '❤️', fill: '#EC4899', stroke: '#9D174D', bg: 'bg-pink-50', shadow: 'shadow-[0_7px_0_#db2777]' },
  { id: 'star', name: 'Star', urduRoman: 'Sitara', urduScript: 'ستارہ', example: 'Twinkle Star', exampleEmoji: '🌟', fill: '#FACC15', stroke: '#B45309', bg: 'bg-yellow-50', shadow: 'shadow-[0_7px_0_#ca8a04]' },
  { id: 'oval', name: 'Oval', urduRoman: 'Baizvi', urduScript: 'بیضوی', example: 'Egg', exampleEmoji: '🥚', fill: '#06B6D4', stroke: '#155E75', bg: 'bg-cyan-50', shadow: 'shadow-[0_7px_0_#0891b2]' },
];

export interface ProduceItem {
  id: string;
  kind: 'fruit' | 'vegetable';
  name: string;
  urduRoman: string;
  urduScript: string;
  emoji: string;
  fact: string;
  bg: string;
  shadow: string;
}

export const FRUIT_ITEMS: ProduceItem[] = [
  { id: 'apple', kind: 'fruit', name: 'Apple', urduRoman: 'Seb', urduScript: 'سیب', emoji: '🍎', fact: 'Sweet and crunchy red apple!', bg: 'bg-rose-100', shadow: 'shadow-[0_7px_0_#e11d48]' },
  { id: 'mango', kind: 'fruit', name: 'Mango', urduRoman: 'Aam', urduScript: 'آم', emoji: '🥭', fact: 'The yummy king of fruits!', bg: 'bg-amber-100', shadow: 'shadow-[0_7px_0_#d97706]' },
  { id: 'banana', kind: 'fruit', name: 'Banana', urduRoman: 'Kela', urduScript: 'کیلا', emoji: '🍌', fact: 'Soft yellow energy fruit!', bg: 'bg-yellow-100', shadow: 'shadow-[0_7px_0_#ca8a04]' },
  { id: 'orange', kind: 'fruit', name: 'Orange', urduRoman: 'Malta', urduScript: 'مالٹا', emoji: '🍊', fact: 'Juicy orange citrus fruit!', bg: 'bg-orange-100', shadow: 'shadow-[0_7px_0_#ea580c]' },
  { id: 'grapes', kind: 'fruit', name: 'Grapes', urduRoman: 'Angoor', urduScript: 'انگور', emoji: '🍇', fact: 'Tiny sweet purple grapes!', bg: 'bg-violet-100', shadow: 'shadow-[0_7px_0_#7c3aed]' },
  { id: 'watermelon', kind: 'fruit', name: 'Watermelon', urduRoman: 'Tarbooz', urduScript: 'تربوز', emoji: '🍉', fact: 'Cool and juicy summer treat!', bg: 'bg-emerald-100', shadow: 'shadow-[0_7px_0_#059669]' },
  { id: 'strawberry', kind: 'fruit', name: 'Strawberry', urduRoman: 'Strawberry', urduScript: 'اسٹرابیری', emoji: '🍓', fact: 'Bright red berry with tiny seeds!', bg: 'bg-pink-100', shadow: 'shadow-[0_7px_0_#db2777]' },
  { id: 'pear', kind: 'fruit', name: 'Pear', urduRoman: 'Nashpati', urduScript: 'ناشپاتی', emoji: '🍐', fact: 'Sweet green juicy pear!', bg: 'bg-lime-100', shadow: 'shadow-[0_7px_0_#65a30d]' },
];

export const VEGETABLE_ITEMS: ProduceItem[] = [
  { id: 'carrot', kind: 'vegetable', name: 'Carrot', urduRoman: 'Gajar', urduScript: 'گاجر', emoji: '🥕', fact: 'Good for bright happy eyes!', bg: 'bg-orange-100', shadow: 'shadow-[0_7px_0_#ea580c]' },
  { id: 'tomato', kind: 'vegetable', name: 'Tomato', urduRoman: 'Tamatar', urduScript: 'ٹماٹر', emoji: '🍅', fact: 'Round, red, and juicy!', bg: 'bg-rose-100', shadow: 'shadow-[0_7px_0_#e11d48]' },
  { id: 'potato', kind: 'vegetable', name: 'Potato', urduRoman: 'Aalu', urduScript: 'آلو', emoji: '🥔', fact: 'Yummy and cozy veggie!', bg: 'bg-amber-100', shadow: 'shadow-[0_7px_0_#b45309]' },
  { id: 'onion', kind: 'vegetable', name: 'Onion', urduRoman: 'Piyaz', urduScript: 'پیاز', emoji: '🧅', fact: 'Has many round layers!', bg: 'bg-fuchsia-100', shadow: 'shadow-[0_7px_0_#c026d3]' },
  { id: 'peas', kind: 'vegetable', name: 'Peas', urduRoman: 'Matar', urduScript: 'مٹر', emoji: '🫛', fact: 'Little green balls in a pod!', bg: 'bg-emerald-100', shadow: 'shadow-[0_7px_0_#059669]' },
  { id: 'cucumber', kind: 'vegetable', name: 'Cucumber', urduRoman: 'Kheera', urduScript: 'کھیرا', emoji: '🥒', fact: 'Fresh and cool green crunch!', bg: 'bg-green-100', shadow: 'shadow-[0_7px_0_#16a34a]' },
  { id: 'corn', kind: 'vegetable', name: 'Corn', urduRoman: 'Bhutta', urduScript: 'بھٹہ', emoji: '🌽', fact: 'Golden sweet kernels!', bg: 'bg-yellow-100', shadow: 'shadow-[0_7px_0_#ca8a04]' },
  { id: 'broccoli', kind: 'vegetable', name: 'Broccoli', urduRoman: 'Broccoli', urduScript: 'بروکلی', emoji: '🥦', fact: 'Looks like a tiny green tree!', bg: 'bg-teal-100', shadow: 'shadow-[0_7px_0_#0d9488]' },
];

export interface BodyPartItem {
  id: string;
  name: string;
  urduRoman: string;
  urduScript: string;
  action: string;
  emoji: string;
  bg: string;
  shadow: string;
}

export const BODY_PART_ITEMS: BodyPartItem[] = [
  { id: 'head', name: 'Head', urduRoman: 'Sar', urduScript: 'سر', action: 'Nod your head!', emoji: '🙂', bg: 'bg-amber-100', shadow: 'shadow-[0_7px_0_#d97706]' },
  { id: 'eyes', name: 'Eyes', urduRoman: 'Aankhein', urduScript: 'آنکھیں', action: 'We see with our eyes!', emoji: '👀', bg: 'bg-sky-100', shadow: 'shadow-[0_7px_0_#0284c7]' },
  { id: 'nose', name: 'Nose', urduRoman: 'Naak', urduScript: 'ناک', action: 'We smell flowers with our nose!', emoji: '👃', bg: 'bg-rose-100', shadow: 'shadow-[0_7px_0_#e11d48]' },
  { id: 'mouth', name: 'Mouth', urduRoman: 'Munh', urduScript: 'منہ', action: 'We smile and speak!', emoji: '👄', bg: 'bg-pink-100', shadow: 'shadow-[0_7px_0_#db2777]' },
  { id: 'ears', name: 'Ears', urduRoman: 'Kaan', urduScript: 'کان', action: 'We hear songs with our ears!', emoji: '👂', bg: 'bg-orange-100', shadow: 'shadow-[0_7px_0_#ea580c]' },
  { id: 'hands', name: 'Hands', urduRoman: 'Haath', urduScript: 'ہاتھ', action: 'Clap your hands!', emoji: '👏', bg: 'bg-emerald-100', shadow: 'shadow-[0_7px_0_#059669]' },
  { id: 'fingers', name: 'Fingers', urduRoman: 'Ungliyan', urduScript: 'انگلیاں', action: 'Wiggle your fingers!', emoji: '🖐️', bg: 'bg-violet-100', shadow: 'shadow-[0_7px_0_#7c3aed]' },
  { id: 'feet', name: 'Feet', urduRoman: 'Paon', urduScript: 'پاؤں', action: 'Stomp your feet!', emoji: '🦶', bg: 'bg-teal-100', shadow: 'shadow-[0_7px_0_#0d9488]' },
  { id: 'hair', name: 'Hair', urduRoman: 'Baal', urduScript: 'بال', action: 'Comb your soft hair!', emoji: '💇', bg: 'bg-indigo-100', shadow: 'shadow-[0_7px_0_#4f46e5]' },
  { id: 'heart', name: 'Heart', urduRoman: 'Dil', urduScript: 'دل', action: 'Feel it beat thump-thump!', emoji: '❤️', bg: 'bg-red-100', shadow: 'shadow-[0_7px_0_#dc2626]' },
];

export interface OppositePair {
  id: string;
  left: { word: string; urduRoman: string; urduScript: string; emoji: string; color: string };
  right: { word: string; urduRoman: string; urduScript: string; emoji: string; color: string };
}

export const OPPOSITE_PAIRS: OppositePair[] = [
  {
    id: 'big-small',
    left: { word: 'Big', urduRoman: 'Bara', urduScript: 'بڑا', emoji: '🐘', color: 'bg-sky-500 text-white shadow-[0_6px_0_#0369a1]' },
    right: { word: 'Small', urduRoman: 'Chota', urduScript: 'چھوٹا', emoji: '🐭', color: 'bg-amber-400 text-amber-950 shadow-[0_6px_0_#b45309]' },
  },
  {
    id: 'hot-cold',
    left: { word: 'Hot', urduRoman: 'Garam', urduScript: 'گرم', emoji: '☀️', color: 'bg-rose-500 text-white shadow-[0_6px_0_#be123c]' },
    right: { word: 'Cold', urduRoman: 'Thanda', urduScript: 'ٹھنڈا', emoji: '❄️', color: 'bg-cyan-500 text-white shadow-[0_6px_0_#0e7490]' },
  },
  {
    id: 'day-night',
    left: { word: 'Day', urduRoman: 'Din', urduScript: 'دن', emoji: '🌤️', color: 'bg-yellow-400 text-amber-950 shadow-[0_6px_0_#a16207]' },
    right: { word: 'Night', urduRoman: 'Raat', urduScript: 'رات', emoji: '🌙', color: 'bg-indigo-700 text-white shadow-[0_6px_0_#312e81]' },
  },
  {
    id: 'happy-sad',
    left: { word: 'Happy', urduRoman: 'Khush', urduScript: 'خوش', emoji: '😄', color: 'bg-emerald-500 text-white shadow-[0_6px_0_#047857]' },
    right: { word: 'Sad', urduRoman: 'Udaas', urduScript: 'اداس', emoji: '😢', color: 'bg-slate-500 text-white shadow-[0_6px_0_#334155]' },
  },
  {
    id: 'fast-slow',
    left: { word: 'Fast', urduRoman: 'Tez', urduScript: 'تیز', emoji: '🐇', color: 'bg-orange-500 text-white shadow-[0_6px_0_#c2410c]' },
    right: { word: 'Slow', urduRoman: 'Aahista', urduScript: 'آہستہ', emoji: '🐢', color: 'bg-teal-500 text-white shadow-[0_6px_0_#0f766e]' },
  },
  {
    id: 'up-down',
    left: { word: 'Up', urduRoman: 'Oopar', urduScript: 'اوپر', emoji: '⬆️', color: 'bg-violet-500 text-white shadow-[0_6px_0_#6d28d9]' },
    right: { word: 'Down', urduRoman: 'Neechey', urduScript: 'نیچے', emoji: '⬇️', color: 'bg-pink-500 text-white shadow-[0_6px_0_#be185d]' },
  },
  {
    id: 'open-close',
    left: { word: 'Open', urduRoman: 'Khula', urduScript: 'کھلا', emoji: '📖', color: 'bg-green-500 text-white shadow-[0_6px_0_#15803d]' },
    right: { word: 'Closed', urduRoman: 'Band', urduScript: 'بند', emoji: '📕', color: 'bg-red-500 text-white shadow-[0_6px_0_#b91c1c]' },
  },
  {
    id: 'full-empty',
    left: { word: 'Full', urduRoman: 'Bhara', urduScript: 'بھرا', emoji: '🥛', color: 'bg-blue-500 text-white shadow-[0_6px_0_#1d4ed8]' },
    right: { word: 'Empty', urduRoman: 'Khali', urduScript: 'خالی', emoji: '🫙', color: 'bg-amber-200 text-amber-950 shadow-[0_6px_0_#d97706]' },
  },
];

export interface DayItem {
  name: string;
  urduRoman: string;
  urduScript: string;
  bg: string;
  shadow: string;
}

export const DAY_ITEMS: DayItem[] = [
  { name: 'Monday', urduRoman: 'Peer', urduScript: 'پیر', bg: 'bg-rose-500', shadow: 'shadow-[0_6px_0_#be123c]' },
  { name: 'Tuesday', urduRoman: 'Mangal', urduScript: 'منگل', bg: 'bg-orange-500', shadow: 'shadow-[0_6px_0_#c2410c]' },
  { name: 'Wednesday', urduRoman: 'Budh', urduScript: 'بدھ', bg: 'bg-amber-500', shadow: 'shadow-[0_6px_0_#b45309]' },
  { name: 'Thursday', urduRoman: 'Jumeraat', urduScript: 'جمعرات', bg: 'bg-emerald-500', shadow: 'shadow-[0_6px_0_#047857]' },
  { name: 'Friday', urduRoman: 'Jummah', urduScript: 'جمعہ', bg: 'bg-teal-500', shadow: 'shadow-[0_6px_0_#0f766e]' },
  { name: 'Saturday', urduRoman: 'Hafta', urduScript: 'ہفتہ', bg: 'bg-sky-500', shadow: 'shadow-[0_6px_0_#0369a1]' },
  { name: 'Sunday', urduRoman: 'Itwaar', urduScript: 'اتوار', bg: 'bg-violet-500', shadow: 'shadow-[0_6px_0_#6d28d9]' },
];

export interface MonthItem {
  num: number;
  name: string;
  urduRoman: string;
  urduScript: string;
  emoji: string;
  bg: string;
  shadow: string;
}

export const MONTH_ITEMS: MonthItem[] = [
  { num: 1, name: 'January', urduRoman: 'Janwari', urduScript: 'جنوری', emoji: '❄️', bg: 'bg-sky-500', shadow: 'shadow-[0_6px_0_#0369a1]' },
  { num: 2, name: 'February', urduRoman: 'Farwari', urduScript: 'فروری', emoji: '💖', bg: 'bg-pink-500', shadow: 'shadow-[0_6px_0_#be185d]' },
  { num: 3, name: 'March', urduRoman: 'March', urduScript: 'مارچ', emoji: '🌸', bg: 'bg-emerald-500', shadow: 'shadow-[0_6px_0_#047857]' },
  { num: 4, name: 'April', urduRoman: 'April', urduScript: 'اپریل', emoji: '🌧️', bg: 'bg-cyan-500', shadow: 'shadow-[0_6px_0_#0e7490]' },
  { num: 5, name: 'May', urduRoman: 'Mai', urduScript: 'مئی', emoji: '🌻', bg: 'bg-amber-500', shadow: 'shadow-[0_6px_0_#b45309]' },
  { num: 6, name: 'June', urduRoman: 'June', urduScript: 'جون', emoji: '☀️', bg: 'bg-orange-500', shadow: 'shadow-[0_6px_0_#c2410c]' },
  { num: 7, name: 'July', urduRoman: 'July', urduScript: 'جولائی', emoji: '🥭', bg: 'bg-yellow-500', shadow: 'shadow-[0_6px_0_#a16207]' },
  { num: 8, name: 'August', urduRoman: 'August', urduScript: 'اگست', emoji: '🍉', bg: 'bg-green-600', shadow: 'shadow-[0_6px_0_#15803d]' },
  { num: 9, name: 'September', urduRoman: 'Sitambar', urduScript: 'ستمبر', emoji: '🎒', bg: 'bg-indigo-500', shadow: 'shadow-[0_6px_0_#4338ca]' },
  { num: 10, name: 'October', urduRoman: 'Actoobar', urduScript: 'اکتوبر', emoji: '🍂', bg: 'bg-amber-600', shadow: 'shadow-[0_6px_0_#92400e]' },
  { num: 11, name: 'November', urduRoman: 'Nawambar', urduScript: 'نومبر', emoji: '🍁', bg: 'bg-rose-500', shadow: 'shadow-[0_6px_0_#be123c]' },
  { num: 12, name: 'December', urduRoman: 'Disambar', urduScript: 'دسمبر', emoji: '⛄', bg: 'bg-violet-500', shadow: 'shadow-[0_6px_0_#6d28d9]' },
];

export interface SeasonItem {
  id: string;
  name: string;
  urduRoman: string;
  urduScript: string;
  emoji: string;
  decor: string;
  description: string;
  bg: string;
  shadow: string;
  panelBg: string;
}

export const SEASON_ITEMS: SeasonItem[] = [
  {
    id: 'spring',
    name: 'Spring',
    urduRoman: 'Bahar',
    urduScript: 'بہار',
    emoji: '🌸',
    decor: '🌷 🦋 🌿 🌼',
    description: 'In Spring, colorful flowers bloom and butterflies dance!',
    bg: 'bg-gradient-to-b from-pink-400 to-emerald-500',
    shadow: 'shadow-[0_8px_0_#047857]',
    panelBg: 'bg-pink-50',
  },
  {
    id: 'summer',
    name: 'Summer',
    urduRoman: 'Garmi',
    urduScript: 'گرمی',
    emoji: '☀️',
    decor: '🥭 🍉 🍦 🕶️',
    description: 'In Summer, the sun shines bright and we eat yummy mangoes!',
    bg: 'bg-gradient-to-b from-amber-300 to-orange-500',
    shadow: 'shadow-[0_8px_0_#c2410c]',
    panelBg: 'bg-amber-50',
  },
  {
    id: 'autumn',
    name: 'Autumn',
    urduRoman: 'Khizan',
    urduScript: 'خزاں',
    emoji: '🍂',
    decor: '🍁 🌬️ 🎃 🌰',
    description: 'In Autumn, orange and yellow leaves fall softly from trees!',
    bg: 'bg-gradient-to-b from-orange-400 to-rose-600',
    shadow: 'shadow-[0_8px_0_#9f1239]',
    panelBg: 'bg-orange-50',
  },
  {
    id: 'winter',
    name: 'Winter',
    urduRoman: 'Sardi',
    urduScript: 'سردی',
    emoji: '❄️',
    decor: '⛄ 🧣 ☕ 🧤',
    description: 'In Winter, the weather is chilly and we wear cozy sweaters!',
    bg: 'bg-gradient-to-b from-sky-400 to-indigo-600',
    shadow: 'shadow-[0_8px_0_#3730a3]',
    panelBg: 'bg-sky-50',
  },
];

export interface RhymeItem {
  id: string;
  title: string;
  lang: 'English' | 'Urdu';
  emoji: string;
  lines: string[];
  romanLines?: string[];
  bg: string;
  shadow: string;
}

export const RHYME_ITEMS: RhymeItem[] = [
  {
    id: 'twinkle',
    title: 'Twinkle Twinkle',
    lang: 'English',
    emoji: '⭐',
    lines: [
      'Twinkle, twinkle, little star,',
      'How I wonder what you are!',
      'Up above the world so high,',
      'Like a diamond in the sky.',
      'Twinkle, twinkle, little star,',
      'How I wonder what you are!',
    ],
    bg: 'bg-indigo-500',
    shadow: 'shadow-[0_7px_0_#3730a3]',
  },
  {
    id: 'baa-baa',
    title: 'Baa Baa Black Sheep',
    lang: 'English',
    emoji: '🐑',
    lines: [
      'Baa, baa, black sheep,',
      'Have you any wool?',
      'Yes sir, yes sir, three bags full!',
      'One for the master,',
      'And one for the dame,',
      'One for the little boy who lives down the lane.',
    ],
    bg: 'bg-emerald-500',
    shadow: 'shadow-[0_7px_0_#047857]',
  },
  {
    id: 'humpty',
    title: 'Humpty Dumpty',
    lang: 'English',
    emoji: '🥚',
    lines: [
      'Humpty Dumpty sat on a wall,',
      'Humpty Dumpty had a great fall!',
      'All the king’s horses,',
      'And all the king’s men,',
      'Couldn’t put Humpty together again.',
    ],
    bg: 'bg-amber-500',
    shadow: 'shadow-[0_7px_0_#b45309]',
  },
  {
    id: 'machli',
    title: 'Machli Jal Ki Rani',
    lang: 'Urdu',
    emoji: '🐟',
    lines: [
      'مچھلی جل کی رانی ہے',
      'جیون اس کا پانی ہے',
      'ہاتھ لگاؤ تو ڈر جائے گی',
      'باہر نکالو تو مر جائے گی',
    ],
    romanLines: [
      'Machli jal ki rani hai,',
      'Jeevan uska paani hai.',
      'Haath lagao toh darr jayegi,',
      'Bahar nikaalo toh marr jayegi!',
    ],
    bg: 'bg-sky-500',
    shadow: 'shadow-[0_7px_0_#0369a1]',
  },
  {
    id: 'abu-laye',
    title: 'Abu Laye Motor Car',
    lang: 'Urdu',
    emoji: '🚗',
    lines: [
      'ابو لائے موٹر کار',
      'اس کے نیچے پہیے چار',
      'بریک لگے تو رک جاتی ہے',
      'ہورن بجے تو چل جاتی ہے',
    ],
    romanLines: [
      'Abu laye motor car,',
      'Uske neechey pahiye chaar.',
      'Brake lage toh ruk jati hai,',
      'Horn baje toh chal jati hai!',
    ],
    bg: 'bg-rose-500',
    shadow: 'shadow-[0_7px_0_#be123c]',
  },
  {
    id: 'johny',
    title: 'Johny Johny Yes Papa',
    lang: 'English',
    emoji: '🍬',
    lines: [
      'Johny, Johny! Yes, Papa?',
      'Eating sugar? No, Papa!',
      'Telling lies? No, Papa!',
      'Open your mouth! Ha, ha, ha!',
    ],
    bg: 'bg-pink-500',
    shadow: 'shadow-[0_7px_0_#be185d]',
  },
];
