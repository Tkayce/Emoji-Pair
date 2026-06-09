import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Switch,
  Alert,
} from 'react-native';
import {s} from 'react-native-wind';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';
import { useGame } from '../context/GameContext';

function SettingRow({ icon, label, description, right }) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingLeft}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <View>
          <Text style={styles.settingLabel}>{label}</Text>
          {description ? <Text style={styles.settingDesc}>{description}</Text> : null}
        </View>
      </View>
      {right}
    </View>
  );
}

function SectionHeader({ title }) {
  return <Text style={styles.sectionHeader}>{title}</Text>;
}

export default function SettingsScreen({ navigation }) {
  const { state, dispatch } = useGame();

  const handleReset = () => {
    Alert.alert(
      'Reset Progress',
      'This will delete all your scores, levels and unlocks. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => dispatch({ type: 'RESET_PROGRESS' }),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>

          {/* Player Info */}
          <View style={styles.profileCard}>
            <Text style={styles.profileIcon}>
              {state.levels.find((l) => l.id === state.currentLevel)?.icon || '⭐'}
            </Text>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>
                {state.levels.find((l) => l.id === state.currentLevel)?.name || 'Rookie'}
              </Text>
              <Text style={styles.profileScore}>{state.totalScore.toLocaleString()} total points</Text>
            </View>
          </View>

          {/* Preferences */}
          <SectionHeader title="PREFERENCES" />
          <View style={styles.card}>
            <SettingRow
              icon="🔊"
              label="Sound Effects"
              description="In-game audio feedback"
              right={
                <Switch
                  value={state.soundEnabled}
                  onValueChange={() => dispatch({ type: 'TOGGLE_SOUND' })}
                  trackColor={{ false: COLORS.bgCardAlt, true: COLORS.primary }}
                  thumbColor={state.soundEnabled ? COLORS.primaryGlow : COLORS.textDim}
                />
              }
            />
            <View style={styles.rowDivider} />
            <SettingRow
              icon="📳"
              label="Vibration"
              description="Haptic feedback on match"
              right={
                <Switch
                  value={state.vibrationEnabled}
                  onValueChange={() => dispatch({ type: 'TOGGLE_VIBRATION' })}
                  trackColor={{ false: COLORS.bgCardAlt, true: COLORS.primary }}
                  thumbColor={state.vibrationEnabled ? COLORS.primaryGlow : COLORS.textDim}
                />
              }
            />
          </View>

          {/* Stats */}
          <SectionHeader title="YOUR STATS" />
          <View style={styles.card}>
            {[
              { label: 'Games Played', value: state.gamesPlayed, icon: '🎮' },
              { label: 'Games Won', value: state.stats.gamesWon, icon: '🏆' },
              { label: 'Games Lost', value: state.stats.gamesLost, icon: '💔' },
              { label: 'Total Matches', value: state.stats.totalMatches, icon: '✅' },
              { label: 'Total Card Flips', value: state.stats.totalFlips, icon: '🃏' },
              {
                label: 'Win Rate',
                value:
                  state.gamesPlayed > 0
                    ? `${Math.round((state.stats.gamesWon / state.gamesPlayed) * 100)}%`
                    : '—',
                icon: '📊',
              },
            ].map((stat, i, arr) => (
              <View key={i}>
                <SettingRow
                  icon={stat.icon}
                  label={stat.label}
                  right={
                    <Text style={styles.statValue}>{stat.value}</Text>
                  }
                />
                {i < arr.length - 1 && <View style={styles.rowDivider} />}
              </View>
            ))}
          </View>

          {/* About */}
          <SectionHeader title="ABOUT" />
          <View style={styles.card}>
            <SettingRow icon="🎮" label="Game Version" right={<Text style={styles.dimText}>1.0.0</Text>} />
            <View style={styles.rowDivider} />
            <SettingRow icon="💜" label="Made with" right={<Text style={styles.dimText}>React Native</Text>} />
            <View style={styles.rowDivider} />
            <SettingRow icon="🧠" label="Channel" right={<Text style={styles.dimText}>Kaycee_explain_3D</Text>} />
          </View>

          {/* Danger zone */}
          <SectionHeader title="DANGER ZONE" />
          <TouchableOpacity onPress={handleReset} style={styles.resetBtn} activeOpacity={0.8}>
            <Text style={styles.resetIcon}>⚠️</Text>
            <View>
              <Text style={styles.resetLabel}>Reset All Progress</Text>
              <Text style={styles.resetDesc}>Cannot be undone</Text>
            </View>
          </TouchableOpacity>

          <View style={{ height: SPACING.xl }} />
        </View>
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
  title: { fontSize: FONTS.sizes.lg, fontWeight: FONTS.weights.black, color: COLORS.text },
  content: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.md },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  profileIcon: { fontSize: 40 },
  profileInfo: {},
  profileName: { fontSize: FONTS.sizes.lg, fontWeight: FONTS.weights.bold, color: COLORS.text },
  profileScore: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, marginTop: 2 },
  sectionHeader: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.black,
    color: COLORS.textDim,
    letterSpacing: 3,
    marginBottom: SPACING.sm,
    marginTop: SPACING.sm,
  },
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, flex: 1 },
  settingIcon: { fontSize: 20 },
  settingLabel: { fontSize: FONTS.sizes.sm, fontWeight: FONTS.weights.semibold, color: COLORS.text },
  settingDesc: { fontSize: FONTS.sizes.xs, color: COLORS.textDim, marginTop: 2 },
  rowDivider: { height: 1, backgroundColor: COLORS.border, marginHorizontal: SPACING.md },
  statValue: { fontSize: FONTS.sizes.md, fontWeight: FONTS.weights.bold, color: COLORS.primaryGlow },
  dimText: { fontSize: FONTS.sizes.sm, color: COLORS.textDim },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.danger + '18',
    borderRadius: RADIUS.xl,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.danger + '44',
    gap: SPACING.md,
    marginBottom: SPACING.sm,
  },
  resetIcon: { fontSize: 24 },
  resetLabel: { fontSize: FONTS.sizes.sm, fontWeight: FONTS.weights.bold, color: COLORS.danger },
  resetDesc: { fontSize: FONTS.sizes.xs, color: COLORS.dangerLight, marginTop: 2 },
});
