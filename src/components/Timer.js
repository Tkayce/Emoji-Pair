import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, RADIUS, SPACING } from '../constants/theme';
import { formatTime } from '../utils/gameUtils';

export default function Timer({ timeLeft, totalTime }) {
  const percentage = (timeLeft / totalTime) * 100;
  
  const getTimerColor = useMemo(() => {
    if (percentage > 50) return COLORS.success;
    if (percentage > 25) return COLORS.accent;
    return COLORS.danger;
  }, [percentage]);

  return (
    <View style={styles.container}>
      <View style={[styles.progressBar, { backgroundColor: COLORS.bgCardAlt }]}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${percentage}%`,
              backgroundColor: getTimerColor,
            },
          ]}
        />
      </View>
      <Text style={[styles.time, { color: getTimerColor }]}>
        {formatTime(timeLeft)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: SPACING.sm,
  },
  progressBar: {
    width: 80,
    height: 6,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: RADIUS.full,
  },
  time: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    letterSpacing: 1,
  },
});
