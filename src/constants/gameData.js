export const DIFFICULTIES = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard',
};

export const DIFFICULTY_CONFIG = {
  [DIFFICULTIES.EASY]: {
    label: 'Easy',
    grid: { rows: 4, cols: 3 },
    pairs: 6,
    timeLimit: 120,
    emoji: '🟢',
    color: '#4ADE80',
    description: '4×3 Grid · 2 min',
  },
  [DIFFICULTIES.MEDIUM]: {
    label: 'Medium',
    grid: { rows: 4, cols: 4 },
    pairs: 8,
    timeLimit: 90,
    emoji: '🟡',
    color: '#FACC15',
    description: '4×4 Grid · 90 sec',
  },
  [DIFFICULTIES.HARD]: {
    label: 'Hard',
    grid: { rows: 5, cols: 6 },
    pairs: 15,
    timeLimit: 60,
    emoji: '🔴',
    color: '#F87171',
    description: '5×6 Grid · 60 sec',
  },
};

export const LEVELS = [
  { id: 1, name: 'Rookie', minScore: 0, unlocked: true, icon: '⭐' },
  { id: 2, name: 'Explorer', minScore: 100, unlocked: false, icon: '🌟' },
  { id: 3, name: 'Hunter', minScore: 300, unlocked: false, icon: '💫' },
  { id: 4, name: 'Wizard', minScore: 600, unlocked: false, icon: '✨' },
  { id: 5, name: 'Champion', minScore: 1000, unlocked: false, icon: '🏆' },
  { id: 6, name: 'Legend', minScore: 1500, unlocked: false, icon: '👑' },
];

export const EMOJI_POOL = [
  '🦊', '🐼', '🦁', '🐸', '🦋', '🐙', '🦄', '🐉',
  '🦊', '🐨', '🐯', '🦉', '🦚', '🦜', '🦩', '🦢',
  '🍕', '🍔', '🍩', '🎂', '🍦', '🍭', '🎃', '🚀',
  '🌈', '⚡', '🔥', '💎', '🎯', '🎸', '🎮', '🏆',
  '🌺', '🌸', '🌻', '🍄', '🌊', '🗻', '🌴', '🏝',
  '🎠', '🎡', '🎢', '🎪', '🎭', '🎨', '🎬', '🎤',
];

export const FLIP_DELAY = 1000; // ms before flipping back unmatched cards
