import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useReducer } from 'react';
import { LEVELS } from '../constants/gameData';

const GameContext = createContext(null);

const STORAGE_KEY = '@EmojiPairFinder_state';

// Safe storage wrapper for web/native compatibility
const SafeStorage = {
  async getItem(key) {
    try {
      return await AsyncStorage.getItem(key);
    } catch (e) {
      console.log('Storage get error:', e);
      return null;
    }
  },
  async setItem(key, value) {
    try {
      return await AsyncStorage.setItem(key, value);
    } catch (e) {
      console.log('Storage set error:', e);
    }
  },
};

const initialState = {
  totalScore: 0,
  currentLevel: 1,
  levels: LEVELS,
  gamesPlayed: 0,
  bestScores: {},
  soundEnabled: true,
  vibrationEnabled: true,
  theme: 'dark',
  stats: {
    totalMatches: 0,
    totalFlips: 0,
    gamesWon: 0,
    gamesLost: 0,
  },
};

function unlockLevels(levels, totalScore) {
  return levels.map((level) => ({
    ...level,
    unlocked: level.id === 1 || totalScore >= level.minScore,
  }));
}

function gameReducer(state, action) {
  switch (action.type) {
    case 'LOAD_STATE':
      return { ...state, ...action.payload };

    case 'ADD_SCORE': {
      const newTotal = state.totalScore + action.payload;
      const updatedLevels = unlockLevels(state.levels, newTotal);
      return {
        ...state,
        totalScore: newTotal,
        levels: updatedLevels,
      };
    }

    case 'SET_BEST_SCORE': {
      const key = `${action.difficulty}_${action.level}`;
      const existing = state.bestScores[key] || 0;
      if (action.score <= existing) return state;
      return {
        ...state,
        bestScores: { ...state.bestScores, [key]: action.score },
      };
    }

    case 'UPDATE_STATS': {
      return {
        ...state,
        gamesPlayed: state.gamesPlayed + 1,
        stats: {
          totalMatches: state.stats.totalMatches + (action.payload.matches || 0),
          totalFlips: state.stats.totalFlips + (action.payload.flips || 0),
          gamesWon: state.stats.gamesWon + (action.payload.won ? 1 : 0),
          gamesLost: state.stats.gamesLost + (action.payload.won ? 0 : 1),
        },
      };
    }

    case 'TOGGLE_SOUND':
      return { ...state, soundEnabled: !state.soundEnabled };

    case 'TOGGLE_VIBRATION':
      return { ...state, vibrationEnabled: !state.vibrationEnabled };

    case 'SET_LEVEL':
      return { ...state, currentLevel: action.payload };

    case 'RESET_PROGRESS':
      return {
        ...initialState,
        soundEnabled: state.soundEnabled,
        vibrationEnabled: state.vibrationEnabled,
      };

    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  useEffect(() => {
    (async () => {
      try {
        const stored = await SafeStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          const levels = unlockLevels(parsed.levels || LEVELS, parsed.totalScore || 0);
          dispatch({ type: 'LOAD_STATE', payload: { ...parsed, levels } });
        }
      } catch (e) {
        console.log('Load state error:', e);
      }
    })();
  }, []);

  useEffect(() => {
    SafeStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
