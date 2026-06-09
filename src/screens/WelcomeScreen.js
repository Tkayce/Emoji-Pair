import { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import GradientButton from '../components/GradientButton';
import { COLORS, FONTS, RADIUS, SPACING } from '../constants/theme';

const FLOATING = ['🦊', '🐼', '🦋', '🐙', '🦄', '🎯', '💎', '🔥'];

// Get initial dimensions with fallback for web
const getScreenDimensions = () => {
  try {
    const { width, height } = Dimensions.get('window');
    return { width: width || 390, height: height || 844 };
  } catch (e) {
    return { width: 390, height: 844 };
  }
};

function FloatingEmoji({ emoji, index, dims }) {
  const { width: W, height: H } = dims;
  const y = useRef(new Animated.Value(H)).current;
  const x = useRef(new Animated.Value((W / FLOATING.length) * index + 20)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const delay = index * 300;
    const loop = () => {
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(opacity, { toValue: 0.18, duration: 800, useNativeDriver: true }),
          Animated.timing(y, {
            toValue: -80,
            duration: 6000 + Math.random() * 3000,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(opacity, { toValue: 0, duration: 400, useNativeDriver: true }),
        ]),
      ]).start(() => {
        y.setValue(H);
        loop();
      });
    };
    loop();
  }, [index, H]);

  return (
    <Animated.Text style={[styles.floater, { transform: [{ translateX: x }, { translateY: y }], opacity }]}>
      {emoji}
    </Animated.Text>
  );
}

export default function WelcomeScreen({ navigation }) {
  const [dims, setDims] = useState(getScreenDimensions());
  const titleScale = useRef(new Animated.Value(0.7)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const cardsOpacity = useRef(new Animated.Value(0)).current;
  const btnOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(200, [
      Animated.parallel([
        Animated.spring(titleScale, { toValue: 1, friction: 6, useNativeDriver: true }),
        Animated.timing(titleOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
      Animated.timing(subtitleOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(cardsOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(btnOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, [titleScale, titleOpacity, subtitleOpacity, cardsOpacity, btnOpacity]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <View style={styles.bg} onLayout={(e) => setDims({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
        {FLOATING.map((e, i) => <FloatingEmoji key={i} emoji={e} index={i} dims={dims} />)}

        <View style={styles.content}>
          {/* Logo / Title */}
          <Animated.View style={{ transform: [{ scale: titleScale }], opacity: titleOpacity, alignItems: 'center' }}>
            <Text style={styles.crown}>🧠</Text>
            <Text style={styles.title}>EMOJI PAIR</Text>
            <Text style={styles.titleAccent}>FINDER</Text>
            <View style={styles.titleUnderline} />
          </Animated.View>

          {/* Tagline */}
          <Animated.Text style={[styles.tagline, { opacity: subtitleOpacity }]}>
            Flip · Match · Win
          </Animated.Text>

          {/* How to play cards */}
          <Animated.View style={[styles.howToPlay, { opacity: cardsOpacity }]}>
            <Text style={styles.howTitle}>HOW TO PLAY</Text>
            {[
              { icon: '👆', text: 'Tap a card to flip it face up' },
              { icon: '🎯', text: 'Find matching emoji pairs' },
              { icon: '⚡', text: 'Beat the clock to earn more stars' },
              { icon: '🏆', text: 'Climb levels & unlock new challenges' },
            ].map((item, i) => (
              <View key={i} style={styles.howRow}>
                <Text style={styles.howIcon}>{item.icon}</Text>
                <Text style={styles.howText}>{item.text}</Text>
              </View>
            ))}
          </Animated.View>

          {/* CTA */}
          <Animated.View style={{ opacity: btnOpacity, width: '100%', alignItems: 'center', gap: SPACING.sm }}>
            <GradientButton
              label="Get Started"
              icon="🚀"
              size="lg"
              onPress={() => navigation.replace('Home')}
              style={{ width: '80%' }}
            />
            <Text style={styles.version}>v1.0.0 · Made with 💜</Text>
          </Animated.View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  bg: { flex: 1, backgroundColor: COLORS.bg, overflow: 'hidden' },
  floater: { position: 'absolute', fontSize: 32 },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
    gap: SPACING.lg,
  },
  crown: { fontSize: 64, marginBottom: 8 },
  title: {
    fontSize: FONTS.sizes.xxxl,
    fontWeight: FONTS.weights.black,
    color: COLORS.text,
    letterSpacing: 6,
    textAlign: 'center',
  },
  titleAccent: {
    fontSize: FONTS.sizes.xxxl,
    fontWeight: FONTS.weights.black,
    color: COLORS.primaryGlow,
    letterSpacing: 6,
    textAlign: 'center',
    marginTop: -8,
  },
  titleUnderline: {
    width: 80,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.accent,
    marginTop: 8,
  },
  tagline: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textMuted,
    letterSpacing: 4,
    fontWeight: FONTS.weights.semibold,
    textTransform: 'uppercase',
  },
  howToPlay: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  howTitle: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.black,
    color: COLORS.accent,
    letterSpacing: 3,
    marginBottom: 4,
    textAlign: 'center',
  },
  howRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  howIcon: { fontSize: 20 },
  howText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textMuted,
    fontWeight: FONTS.weights.medium,
    flex: 1,
  },
  version: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textDim,
    marginTop: SPACING.xs,
  },
});
