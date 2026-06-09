import { EMOJI_POOL } from '../constants/gameData';

export function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateCards(pairs) {
  const pool = shuffleArray([...EMOJI_POOL]).slice(0, pairs);
  const doubled = [...pool, ...pool];
  const shuffled = shuffleArray(doubled);
  return shuffled.map((emoji, index) => ({
    id: index,
    emoji,
    isFlipped: false,
    isMatched: false,
  }));
}

export function calculateScore({ moves, timeLeft, totalPairs, difficulty }) {
  const baseScore = totalPairs * 50;
  const timeBonus = timeLeft * 2;
  const movePenalty = Math.max(0, (moves - totalPairs) * 5);
  const difficultyMultiplier = {
    easy: 1,
    medium: 1.5,
    hard: 2,
  }[difficulty] || 1;

  const raw = (baseScore + timeBonus - movePenalty) * difficultyMultiplier;
  return Math.max(10, Math.round(raw));
}

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function getStarRating(moves, pairs) {
  const ratio = moves / pairs;
  if (ratio <= 1.3) return 3;
  if (ratio <= 1.8) return 2;
  return 1;
}
