import { useCallback, useEffect, useRef, useState } from 'react';
import {
    Dimensions,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    Vibration,
    View
} from 'react-native';
import Card from '../components/Card';
import Confetti from '../components/Confetti';
import Timer from '../components/Timer';
import { DIFFICULTY_CONFIG, FLIP_DELAY } from '../constants/gameData';
import { COLORS, FONTS, RADIUS, SPACING } from '../constants/theme';
import { useGame } from '../context/GameContext';
import { calculateScore, generateCards } from '../utils/gameUtils';

const { width: W } = Dimensions.get('window');

export default function GameScreen({ navigation, route }) {
  const { difficulty, levelId } = route.params;
  const config = DIFFICULTY_CONFIG[difficulty];
  const { state, dispatch } = useGame();

  const { rows, cols } = config.grid;
  const pairs = config.pairs;

  const [cards, setCards] = useState([]);
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedCount, setMatchedCount] = useState(0);
  const [moves, setMoves] = useState(0);
  const [timeLeft, setTimeLeft] = useState(config.timeLimit);
  const [isLocked, setIsLocked] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const timerRef = useRef(null);
  const gameOverRef = useRef(false);

  // Init
  useEffect(() => {
    startGame();
    return () => clearInterval(timerRef.current);
  }, []);

  const startGame = () => {
    gameOverRef.current = false;
    setCards(generateCards(pairs));
    setFlippedIds([]);
    setMatchedCount(0);
    setMoves(0);
    setTimeLeft(config.timeLimit);
    setGameOver(false);
    setShowConfetti(false);
    setIsLocked(false);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleGameEnd(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  const handleGameEnd = useCallback((won) => {
    if (gameOverRef.current) return;
    gameOverRef.current = true;
    clearInterval(timerRef.current);
    setGameOver(true);

    if (won) {
      setShowConfetti(true);
      if (state.vibrationEnabled) Vibration.vibrate([0, 100, 50, 100]);
    }

    // Delay then navigate to result
    setTimeout(() => {
      const finalMoves = moves;
      const tLeft = won ? timeLeft : 0;
      const score = won ? calculateScore({ moves: finalMoves, timeLeft: tLeft, totalPairs: pairs, difficulty }) : 0;

      dispatch({ type: 'UPDATE_STATS', payload: { matches: pairs, flips: finalMoves * 2, won } });
      if (won) {
        dispatch({ type: 'ADD_SCORE', payload: score });
        dispatch({ type: 'SET_BEST_SCORE', difficulty, level: levelId, score });
      }

      navigation.replace('Result', {
        won,
        score,
        moves: finalMoves,
        timeLeft: tLeft,
        difficulty,
        levelId,
        pairs,
      });
    }, won ? 1800 : 800);
  }, [moves, timeLeft, pairs, difficulty, levelId]);

  const handleCardPress = useCallback((cardId) => {
    if (isLocked || gameOverRef.current) return;

    setFlippedIds((prev) => {
      if (prev.includes(cardId) || prev.length === 2) return prev;

      const newFlipped = [...prev, cardId];

      setCards((prevCards) =>
        prevCards.map((c) => (c.id === cardId ? { ...c, isFlipped: true } : c))
      );

      if (newFlipped.length === 2) {
        setMoves((m) => m + 1);
        setIsLocked(true);

        // Check match
        const [id1, id2] = newFlipped;
        const card1 = cards.find((c) => c.id === id1);
        const card2 = cards.find((c) => c.id === id2);

        if (card1 && card2 && card1.emoji === card2.emoji) {
          // Match!
          if (state.vibrationEnabled) Vibration.vibrate(80);
          setCards((prevCards) =>
            prevCards.map((c) =>
              c.id === id1 || c.id === id2 ? { ...c, isMatched: true, isFlipped: true } : c
            )
          );
          const newMatched = matchedCount + 1;
          setMatchedCount(newMatched);
          setIsLocked(false);
          if (newMatched === pairs) handleGameEnd(true);
        } else {
          // No match — flip back
          setTimeout(() => {
            setCards((prevCards) =>
              prevCards.map((c) =>
                c.id === id1 || c.id === id2 ? { ...c, isFlipped: false } : c
              )
            );
            setIsLocked(false);
          }, FLIP_DELAY);
        }

        return [];
      }

      return newFlipped;
    });
  }, [isLocked, cards, matchedCount, pairs, handleGameEnd, state.vibrationEnabled]);

  // Card sizing - responsive with proper scaling
  const cardGap = SPACING.md;
  const boardPadding = SPACING.lg;
  const availableWidth = Math.max(300, W - boardPadding * 2);
  const rawCardSize = (availableWidth - cardGap * (cols - 1)) / cols;
  const maxCardSize = 120; // Cap card size for very large screens
  const cardSize = Math.min(Math.floor(rawCardSize), maxCardSize);

  const level = state.levels.find((l) => l.id === levelId);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <Confetti visible={showConfetti} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            clearInterval(timerRef.current);
            navigation.goBack();
          }}
          style={styles.iconBtn}
        >
          <Text style={styles.iconBtnText}>✕</Text>
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.levelLabel}>{level?.icon} {level?.name}</Text>
          <Text style={[styles.diffLabel, { color: config.color }]}>{config.label}</Text>
        </View>

        <TouchableOpacity onPress={startGame} style={styles.iconBtn}>
          <Text style={styles.iconBtnText}>↺</Text>
        </TouchableOpacity>
      </View>

      {/* Stats bar */}
      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{moves}</Text>
          <Text style={styles.statLbl}>MOVES</Text>
        </View>

        <Timer timeLeft={timeLeft} totalTime={config.timeLimit} />

        <View style={styles.statItem}>
          <Text style={styles.statNum}>{matchedCount}/{pairs}</Text>
          <Text style={styles.statLbl}>PAIRS</Text>
        </View>
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${(matchedCount / pairs) * 100}%`, backgroundColor: config.color },
          ]}
        />
      </View>

      {/* Board */}
      <View style={styles.board}>
        {Array.from({ length: rows }).map((_, rowIdx) => (
          <View key={rowIdx} style={styles.row}>
            {cards.slice(rowIdx * cols, rowIdx * cols + cols).map((card) => (
              <Card
                key={card.id}
                card={card}
                onPress={handleCardPress}
                cardSize={cardSize}
                disabled={isLocked}
                gap={cardGap}
              />
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.sm,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconBtnText: { fontSize: 18, color: COLORS.text, fontWeight: FONTS.weights.bold },
  headerCenter: { alignItems: 'center' },
  levelLabel: { fontSize: FONTS.sizes.md, fontWeight: FONTS.weights.bold, color: COLORS.text },
  diffLabel: { fontSize: FONTS.sizes.xs, fontWeight: FONTS.weights.semibold, letterSpacing: 2 },
  statsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
  },
  statItem: { alignItems: 'center' },
  statNum: { fontSize: FONTS.sizes.xl, fontWeight: FONTS.weights.black, color: COLORS.text },
  statLbl: { fontSize: FONTS.sizes.xs, color: COLORS.textDim, letterSpacing: 2, fontWeight: FONTS.weights.semibold },
  progressTrack: {
    height: 4,
    backgroundColor: COLORS.bgCardAlt,
    marginHorizontal: SPACING.lg,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  progressFill: {
    height: '100%',
    borderRadius: RADIUS.full,
  },
  board: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
});
