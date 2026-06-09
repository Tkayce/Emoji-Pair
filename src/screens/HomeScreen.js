import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Animated,
  Dimensions,
} from 'react-native';
import {s} from 'react-native-wind';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';
import { DIFFICULTY_CONFIG, DIFFICULTIES } from '../constants/gameData';
import { useGame } from '../context/GameContext';

const { width: W } = Dimensions.get('window');

function DifficultyCard({ config, diffKey, onPress, index }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, delay: index * 120, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, delay: index * 120, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      <TouchableOpacity
        onPress={() => onPress(diffKey)}
        activeOpacity={0.85}
        style={[styles.diffCard, { borderColor: config.color + '55' }]}
      >
        <View style={[styles.diffIconCircle, { backgroundColor: config.color + '22' }]}>
          <Text style={styles.diffIcon}>{config.emoji}</Text>
        </View>
        <View style={styles.diffInfo}>
          <Text style={[styles.diffLabel, { color: config.color }]}>{config.label}</Text>
          <Text style={styles.diffDesc}>{config.description}</Text>
          <Text style={styles.diffPairs}>{config.pairs} pairs to match</Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function HomeScreen({ navigation }) {
  const { state } = useGame();

  const handleDifficulty = (diff) => {
    navigation.navigate('Levels', { difficulty: diff });
  };

  const currentLevel = state.levels.find((l) => l.id === state.currentLevel) || state.levels[0];
  const nextLevel = state.levels.find((l) => l.id === state.currentLevel + 1);
  const progressToNext = nextLevel
    ? (state.totalScore - currentLevel.minScore) / (nextLevel.minScore - currentLevel.minScore)
    : 1;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Ready to play?</Text>
            <Text style={styles.appName}>Emoji Pair Finder</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Settings')}
            style={styles.settingsBtn}
          >
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Player Card */}
        <View style={styles.playerCard}>
          <View style={styles.playerRow}>
            <Text style={styles.levelIcon}>{currentLevel.icon}</Text>
            <View style={styles.playerInfo}>
              <Text style={styles.levelName}>{currentLevel.name}</Text>
              <Text style={styles.levelScore}>
                {state.totalScore.toLocaleString()} pts
                {nextLevel ? ` · ${nextLevel.minScore - state.totalScore} to ${nextLevel.name}` : ' · MAX'}
              </Text>
            </View>
            <View style={styles.statsPill}>
              <Text style={styles.statsPillText}>🏆 {state.stats.gamesWon}W</Text>
            </View>
          </View>
          {/* Progress bar */}
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${Math.min(progressToNext, 1) * 100}%` }]} />
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Played', value: state.gamesPlayed },
            { label: 'Matches', value: state.stats.totalMatches },
            { label: 'Win Rate', value: state.gamesPlayed > 0 ? `${Math.round((state.stats.gamesWon / state.gamesPlayed) * 100)}%` : '—' },
          ].map((stat, i) => (
            <View key={i} style={styles.statBox}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Select Difficulty */}
        <Text style={styles.sectionTitle}>SELECT DIFFICULTY</Text>
        {Object.entries(DIFFICULTY_CONFIG).map(([key, config], i) => (
          <DifficultyCard
            key={key}
            diffKey={key}
            config={config}
            onPress={handleDifficulty}
            index={i}
          />
        ))}

        <View style={{ height: SPACING.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.md },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.lg,
  },
  greeting: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, fontWeight: FONTS.weights.medium },
  appName: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.black,
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  settingsBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  settingsIcon: { fontSize: 22 },
  playerCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  playerRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.sm },
  levelIcon: { fontSize: 32 },
  playerInfo: { flex: 1 },
  levelName: { fontSize: FONTS.sizes.lg, fontWeight: FONTS.weights.bold, color: COLORS.text },
  levelScore: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 2 },
  statsPill: {
    backgroundColor: COLORS.bgCardAlt,
    borderRadius: RADIUS.full,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statsPillText: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, fontWeight: FONTS.weights.semibold },
  progressBar: {
    height: 5,
    backgroundColor: COLORS.bgCardAlt,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    padding: SPACING.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statValue: { fontSize: FONTS.sizes.lg, fontWeight: FONTS.weights.black, color: COLORS.primaryGlow },
  statLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textDim, marginTop: 2, fontWeight: FONTS.weights.medium },
  sectionTitle: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.black,
    color: COLORS.textDim,
    letterSpacing: 3,
    marginBottom: SPACING.sm,
  },
  diffCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1.5,
    gap: SPACING.md,
  },
  diffIconCircle: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diffIcon: { fontSize: 24 },
  diffInfo: { flex: 1 },
  diffLabel: { fontSize: FONTS.sizes.md, fontWeight: FONTS.weights.bold, marginBottom: 2 },
  diffDesc: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted },
  diffPairs: { fontSize: FONTS.sizes.xs, color: COLORS.textDim, marginTop: 2 },
  arrow: { fontSize: FONTS.sizes.xl, color: COLORS.textDim, fontWeight: FONTS.weights.bold },
});
