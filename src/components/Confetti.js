import { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, View } from 'react-native';

const { width: W, height: H } = Dimensions.get('window');

const CONFETTI_EMOJIS = ['🎉', '✨', '🎊', '⭐', '💫', '🌟'];

function ConfettiPiece({ index }) {
  const x = useRef(new Animated.Value(Math.random() * W)).current;
  const y = useRef(new Animated.Value(-50)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const delay = index * 50;
    const duration = 2000 + Math.random() * 1000;

    Animated.parallel([
      Animated.timing(y, {
        toValue: H + 100,
        duration,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(rotate, {
        toValue: 720,
        duration,
        delay,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(delay + duration - 300),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const rotateZ = rotate.interpolate({
    inputRange: [0, 360],
    outputRange: ['0deg', '360deg'],
  });

  const emoji = CONFETTI_EMOJIS[index % CONFETTI_EMOJIS.length];

  return (
    <Animated.Text
      style={[
        styles.confetti,
        {
          transform: [{ translateX: x }, { translateY: y }, { rotateZ }],
          opacity,
        },
      ]}
    >
      {emoji}
    </Animated.Text>
  );
}

export default function Confetti({ visible }) {
  if (!visible) return null;

  return (
    <View style={styles.container} pointerEvents="none">
      {Array.from({ length: 30 }).map((_, i) => (
        <ConfettiPiece key={i} index={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: W,
    height: H,
    overflow: 'hidden',
  },
  confetti: {
    position: 'absolute',
    fontSize: 28,
  },
});
