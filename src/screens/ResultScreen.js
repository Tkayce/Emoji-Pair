import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import {s} from 'react-native-wind';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';
import { DIFFICULTY_CONFIG } from '../constants/gameData';
import { getStarRating, formatTime } from '../utils/gameUtils';
import GradientButton from '../components/GradientButton';
import StarRating from '../components/StarRating';

export default function ResultScreen({ navigation, route }) {
  const { won, score, moves, timeLeft, difficulty, levelId, pairs } = route.params;
  const config = DIFFICULTY_CONFIG[difficulty];
  const stars = won ? getStarRating(moves, pairs) : 0;

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, friction: 5, tension: 70, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>

          {/* Result emoji */}
          <Text style={styles.resultEmoji}>{won ? '🏆' : '💔'}</Text>
          <Text style={[styles.resultTitle, { color: won ? COLORS.accentLight : COLORS.dangerLight }]}>
            {won ? 'You Won!' : 'Time\'s Up!'}
          </Text>
          <Text style={styles.resultSub}>
            {won ? 'Amazing memory!' : 'Better luck next time!'}
          </Text>

          {/* Stars */}
          {won && (
            <View style={styles.starsRow}>
              <StarRating stars={stars} size={40} />
            </View>
          )}

          {/* Score card */}
          <View style={styles.scoreCard}>
            <View style={styles.scoreBig}>
              <Text style={styles.scoreNum}>{score.toLocaleString()}</Text>
              <Text style={styles.scoreLbl}>POINTS</Text>
            </View>

            <View style={styles.divider} />

            {/* Stats grid */}
            <View style={styles.statsGrid}>
              {[
                { label: 'Moves', value: moves, icon: '👆' },
                { label: 'Time Left', value: won ? formatTime(timeLeft) : '0:00', icon: '⏱' },
                { label: 'Pairs', value: `${pairs}/${pairs}`, icon: '🎯' },
                { label: 'Difficulty', value: config.label, icon: config.emoji },
              ].map((stat, i) => (
                <View key={i} style={styles.statBox}>
                  <Text style={styles.statIcon}>{stat.icon}</Text>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Action buttons */}
          <View style={styles.actions}>
            <GradientButton
              label="Play Again"
              icon="🔄"
              size="lg"
              onPress={() => navigation.replace('Game', { difficulty, levelId })}
              style={{ width: '100%' }}
            />
            <GradientButton
              label="Level Select"
              icon="📋"
              size="md"
              onPress={() => navigation.navigate('Levels', { difficulty })}
              color={COLORS.bgCard}
              colorLight={COLORS.border}
              textColor={COLORS.textMuted}
              style={{ width: '100%', borderColor: COLORS.border }}
            />
            <GradientButton
              label="Home"
              icon="🏠"
              size="md"
              onPress={() => navigation.navigate('Home')}
              color={COLORS.bgCard}
              colorLight={COLORS.border}
              textColor={COLORS.textMuted}
              style={{ width: '100%', borderColor: COLORS.border }}
            />
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { flexGrow: 1, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.xl },
  container: { flex: 1, alignItems: 'center', gap: SPACING.md },
  resultEmoji: { fontSize: 80, marginTop: SPACING.lg },
  resultTitle: { fontSize: FONTS.sizes.xxl, fontWeight: FONTS.weights.black, letterSpacing: -0.5 },
  resultSub: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted },
  starsRow: { marginVertical: SPACING.xs },
  scoreCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: SPACING.md,
  },
  scoreBig: { alignItems: 'center' },
  scoreNum: {
    fontSize: FONTS.sizes.xxxl,
    fontWeight: FONTS.weights.black,
    color: COLORS.accentLight,
    letterSpacing: -1,
  },
  scoreLbl: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textDim,
    letterSpacing: 3,
    fontWeight: FONTS.weights.semibold,
  },
  divider: { width: '100%', height: 1, backgroundColor: COLORS.border },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, justifyContent: 'center' },
  statBox: {
    backgroundColor: COLORS.bgCardAlt,
    borderRadius: RADIUS.lg,
    padding: SPACING.sm,
    alignItems: 'center',
    minWidth: 80,
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statIcon: { fontSize: 20 },
  statValue: { fontSize: FONTS.sizes.md, fontWeight: FONTS.weights.bold, color: COLORS.text },
  statLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textDim },
  actions: { width: '100%', gap: SPACING.sm, marginTop: SPACING.sm },
});
