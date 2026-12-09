export const BIRTHDAY_CONFIG = {
  recipientName: "Samia Rubab",
  shortName: "Samia Rubab",
  birthdayDay: 11,
  birthdayMonthName: "DECEMBER",
  birthdayYear: 2026,
  formattedDate: "11 · 12 · 2026",
  displayDateLabel: "11 · DECEMBER",
  totalSteps: 8, // 00 through 07
};

export const WISHES_LIST = [
  "May your smile always stay this beautiful.",
  "May happiness find you wherever you go.",
  "May every dream in your heart come true.",
  "May your life always be filled with love and peace.",
];

export const LETTER_TEXT = `Dear Samia Rubab,

May every single day of your life
bring you immense joy,
success,
and endless reasons to smile.

Wishing you a lifetime of love
and beautiful moments! ❤️`;

export interface BalloonWish {
  id: number;
  wish: string;
  gradientFrom: string;
  gradientTo: string;
  highlightColor: string;
}

export const BALLOON_WISHES: BalloonWish[] = [
  {
    id: 1,
    wish: "May you always have a reason to smile. ❤️",
    gradientFrom: "#f8b4c4",
    gradientTo: "#e26d88",
    highlightColor: "#ffe4ec",
  },
  {
    id: 2,
    wish: "May your dreams become beautiful realities. ✨",
    gradientFrom: "#ec6f89",
    gradientTo: "#c83b59",
    highlightColor: "#ffd6df",
  },
  {
    id: 3,
    wish: "May happiness follow you everywhere. 🤍",
    gradientFrom: "#a70e33",
    gradientTo: "#65041a",
    highlightColor: "#e6738e",
  },
  {
    id: 4,
    wish: "May every year make your life even more beautiful. 🌸",
    gradientFrom: "#f28aa2",
    gradientTo: "#cf4a68",
    highlightColor: "#ffe0e8",
  },
  {
    id: 5,
    wish: "May you always be surrounded by love. ❤️",
    gradientFrom: "#a00d30",
    gradientTo: "#5f0318",
    highlightColor: "#e26a86",
  },
  {
    id: 6,
    wish: "May this birthday be your happiest chapter. 🎂",
    gradientFrom: "#d93b5e",
    gradientTo: "#961432",
    highlightColor: "#ffb8c8",
  },
];

export interface MemoryItem {
  id: number;
  src: string;
  caption: string;
  alt: string;
}

export const MEMORIES: MemoryItem[] = [
  {
    id: 1,
    src: "/images/memory-1.jpg",
    caption: "Our first wonderful memory ❤️",
    alt: "Cozy sofa memory",
  },
  {
    id: 2,
    src: "/images/memory-2.jpg",
    caption: "Endless smiles together ✨",
    alt: "Birthday cake bench memory",
  },
  {
    id: 3,
    src: "/images/memory-3.jpg",
    caption: "Every moment is special 🌸",
    alt: "Sweet hug under moonlight",
  },
  {
    id: 4,
    src: "/images/memory-4.jpg",
    caption: "Two hearts, one journey 💫",
    alt: "Holding hands under fairy lights",
  },
];
