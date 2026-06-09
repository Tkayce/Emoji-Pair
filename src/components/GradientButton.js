import React from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { COLORS, FONTS, RADIUS, SPACING } from '../constants/theme';

export default function GradientButton({
  label,
  icon,
  size = 'md',
  onPress,
  color = COLORS.primary,
  colorLight = COLORS.primaryLight,
  textColor = COLORS.white,
  style,
  ...props
}) {
  const scaleRef = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleRef, {
      toValue: 0.95,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleRef, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  const sizeConfig = {
    sm: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs, fontSize: FONTS.sizes.sm },
    md: { paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm, fontSize: FONTS.sizes.md },
    lg: { paddingHorizontal: SPACING.xl, paddingVertical: SPACING.md, fontSize: FONTS.sizes.lg },
  };

  const config = sizeConfig[size] || sizeConfig.md;

  return (
    <Animated.View style={{ transform: [{ scale: scaleRef }], ...style }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.8}
        style={[
          styles.button,
          {
            paddingHorizontal: config.paddingHorizontal,
            paddingVertical: config.paddingVertical,
            backgroundColor: color,
            borderColor: colorLight,
          },
        ]}
        {...props}
      >
        <View style={styles.content}>
          {icon && <Text style={styles.icon}>{icon}</Text>}
          <Text
            style={[
              styles.label,
              {
                fontSize: config.fontSize,
                color: textColor,
              },
            ]}
          >
            {label}
          </Text>
        </View>
        {/* Highlight gradient effect */}
        <View
          style={[
            styles.highlight,
            {
              borderTopColor: colorLight + '60',
              borderLeftColor: colorLight + '60',
              borderRightColor: 'transparent',
              borderBottomColor: 'transparent',
            },
          ]}
        />
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    overflow: 'hidden',
    position: 'relative',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
  },
  icon: {
    fontSize: FONTS.sizes.lg,
  },
  label: {
    fontWeight: FONTS.weights.bold,
    letterSpacing: 0.5,
  },
  highlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    pointerEvents: 'none',
  },
});
