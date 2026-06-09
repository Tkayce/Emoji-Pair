import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {s} from 'react-native-wind';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';
import { DIFFICULTY_CONFIG } from '../constants/gameData';
import { useGame } from '../context/GameContext';

export default function LevelsScreen({ navigation, route }) {
  const { difficulty } = route.params;
  const { state } = useGame();
  const config = DIFFICULTY_CONFIG[difficulty];

  const handleLevel = (level) => {
    if (!level.unlocked) return;
    navigation.navigate('Game', { difficulty, levelId: level.id });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.diffEmoji}>{config.emoji}</Text>
          <Text style={[styles.diffLabel, { color: config.color }]}>{config.label}</Text>
        </View>
        <View style={{ width: 44 }} />
      </View>

      <Text style={styles.subheader}>{config.description}</Text>
      <Text style={styles.hint}>Total Score: {state.totalScore.toLocaleString()} pts</Text>

      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {state.levels.map((level, i) => {
          const bestKey = `${difficulty}_${level.id}`;
          const bestScore = state.bestScores[bestKey] || 0;
          const isLocked = !level.unlocked;

          return (
            <TouchableOpacity
              key={level.id}
              onPress={() => handleLevel(level)}
              activeOpacity={isLocked ? 1 : 0.8}
              style={[
                styles.levelCard,
                isLocked && styles.locked,
                !isLocked && { borderColor: config.color + '44' },
              ]}
            >
              <View style={styles.levelTop}>
                <Text style={[styles.levelIcon, isLocked && styles.lockedText]}>
                  {isLocked ? '🔒' : level.icon}
                </Text>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelNum}>{level.id}</Text>
                </View>
              </View>

              <Text style={[styles.levelName, isLocked && styles.lockedText]}>
                {level.name}
              </Text>

              {isLocked ? (
                <Text style={styles.unlockHint}>
                  {level.minScore.toLocaleString()} pts
                </Text>
              ) : bestScore > 0 ? (
                <Text style={[styles.bestScore, { color: config.color }]}>
                  ⭐ {bestScore}
                </Text>
              ) : (
                <Text style={styles.playHint}>Tap to Play</Text>
              )}
            </TouchableOpacity>
          );
        })}
        <View style={{ height: SPACING.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  backIcon: { fontSize: 28, color: COLORS.text, lineHeight: 36 },
  headerCenter: { alignItems: 'center' },
  diffEmoji: { fontSize: 28 },
  diffLabel: { fontSize: FONTS.sizes.lg, fontWeight: FONTS.weights.black },
  subheader: {
    textAlign: 'center',
    fontSize: FONTS.sizes.sm,
    color: COLORS.textMuted,
    marginBottom: SPACING.xs,
  },
  hint: {
    textAlign: 'center',
    fontSize: FONTS.sizes.xs,
    color: COLORS.textDim,
    marginBottom: SPACING.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    justifyContent: 'space-between',
  },
  levelCard: {
    width: '47%',
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    padding: SPACING.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: 6,
    minHeight: 120,
    justifyContent: 'center',
  },
  locked: {
    opacity: 0.45,
    borderColor: COLORS.border,
  },
  levelTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
  },
  levelIcon: { fontSize: 28 },
  lockedText: { color: COLORS.textDim },
  levelBadge: {
    backgroundColor: COLORS.bgCardAlt,
    borderRadius: RADIUS.full,
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: -4,
    right: -4,
  },
  levelNum: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, fontWeight: FONTS.weights.bold },
  levelName: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.text,
    textAlign: 'center',
  },
  unlockHint: { fontSize: FONTS.sizes.xs, color: COLORS.textDim },
  bestScore: { fontSize: FONTS.sizes.sm, fontWeight: FONTS.weights.bold },
  playHint: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted },
});
