import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/theme';

export default function StarRating({ stars = 0, size = 40 }) {
  return (
    <View style={styles.container}>
      {[1, 2, 3].map((i) => (
        <Text
          key={i}
          style={[
            styles.star,
            {
              fontSize: size,
              opacity: i <= stars ? 1 : 0.2,
              color: COLORS.accentLight,
            },
          ]}
        >
          ⭐
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
  },
  star: {
    fontWeight: '600',
  },
});
