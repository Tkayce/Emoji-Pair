import { useEffect, useRef } from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity
} from 'react-native';
import { COLORS, RADIUS } from '../constants/theme';

export default function Card({ card, onPress, cardSize, disabled, gap = 4 }) {
  const flipAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(flipAnim, {
        toValue: card.isFlipped ? 1 : 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: card.isMatched ? 0 : 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, [card.isFlipped, card.isMatched, flipAnim, scaleAnim]);

  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const handlePress = () => {
    if (!disabled && !card.isMatched) {
      onPress(card.id);
    }
  };

  return (
    <Animated.View
      style={{
        width: cardSize,
        height: cardSize,
        margin: gap / 2,
        transform: [{ scale: scaleAnim }],
      }}
    >
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={handlePress}
        disabled={disabled || card.isMatched}
        style={[styles.card, { width: cardSize, height: cardSize }]}
      >
        {/* Back face - shows when not flipped */}
        <Animated.View
          style={[
            styles.face,
            styles.backFace,
            {
              width: cardSize,
              height: cardSize,
              opacity: backOpacity,
              position: 'absolute',
            },
          ]}
        >
          <Text style={styles.cardBackEmoji}>🔷</Text>
        </Animated.View>

        {/* Front face - shows when flipped */}
        <Animated.View
          style={[
            styles.face,
            styles.frontFace,
            {
              width: cardSize,
              height: cardSize,
              opacity: frontOpacity,
              position: 'absolute',
            },
            card.isMatched && styles.matchedFace,
          ]}
        >
          <Text style={[styles.emoji, { fontSize: cardSize * 0.5 }]}>
            {card.emoji}
          </Text>
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.md,
    overflow: 'hidden',
  },
  face: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.md,
    borderWidth: 2,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backFace: {
    backgroundColor: COLORS.cardBack,
    borderColor: COLORS.border,
  },
  frontFace: {
    backgroundColor: COLORS.cardFace,
    borderColor: COLORS.borderLight,
  },
  matchedFace: {
    backgroundColor: COLORS.bgCardAlt,
  },
  emoji: {
    fontWeight: '600',
  },
  cardBackEmoji: {
    fontSize: 24,
  },
});
