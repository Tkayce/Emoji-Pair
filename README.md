# 🧠 Emoji Pair Finder

A polished React Native Expo memory card game with levels, difficulties, and animated card flips.

---

## 📁 Project Structure

```
EmojiPairFinder/
├── App.js
└── src/
    ├── screens/
    │   ├── WelcomeScreen.js      ← Intro + "Get Started"
    │   ├── HomeScreen.js         ← Difficulty selection + stats
    │   ├── LevelsScreen.js       ← Level unlock grid
    │   ├── GameScreen.js         ← Core gameplay
    │   ├── ResultScreen.js       ← Win/loss + score
    │   └── SettingsScreen.js     ← Toggles + stats + reset
    ├── components/
    │   ├── Card.js               ← Animated flip card
    │   ├── Timer.js              ← Countdown timer circle
    │   ├── GradientButton.js     ← Reusable button
    │   ├── StarRating.js         ← Animated 1–3 stars
    │   └── Confetti.js           ← Win particle burst
    ├── context/
    │   └── GameContext.js        ← Global state + AsyncStorage
    ├── navigation/
    │   └── AppNavigator.js       ← React Navigation stack
    ├── utils/
    │   └── gameUtils.js          ← Shuffle, score, star rating
    └── constants/
        ├── gameData.js           ← Emojis, levels, difficulties
        └── theme.js              ← Colors, fonts, spacing
```

---

## 🎮 Game Features

- **3 Difficulties:** Easy (4×3), Medium (4×4), Hard (5×6)
- **6 Levels to Unlock** — progress through Rookie → Legend by earning points
- **Score System** — base points + time bonus - move penalty × difficulty multiplier
- **Star Rating** — 1–3 stars based on move efficiency
- **Animated card flips** — spring physics via React Native Animated
- **Confetti burst** on win
- **Vibration feedback** on match
- **Settings screen** — sound/vibration toggles, stats, progress reset
- **Persistent storage** — progress saved via AsyncStorage

---

## 📦 Install Dependencies

Run these inside your Expo project root:

```bash
# Core Navigation
npx expo install @react-navigation/native
npx expo install @react-navigation/native-stack
npx expo install react-native-screens
npx expo install react-native-safe-area-context

# Storage
npx expo install @react-native-async-storage/async-storage

# Wind (already in your setup)
npm install react-native-wind
```

Or install all at once:
```bash
npx expo install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage && npm install react-native-wind
```

---

## 🚀 How to Run

1. Copy the `src/` folder and `App.js` into your Expo project root
2. Install dependencies above
3. Run: `npx expo start`

---

## 🎨 Design System

- **Theme:** Deep cosmic purple dark mode
- **Palette:** `#0F0A1E` bg · `#7C3AED` primary · `#F59E0B` accent
- **Cards:** Spring-physics 3D flip animation
- **Typography:** System bold with wide letter-spacing for a bold, game-feel aesthetic

---

## 🏆 Level Unlock Thresholds

| Level | Name      | Points Required |
|-------|-----------|----------------|
| 1     | Rookie    | 0 (default)    |
| 2     | Explorer  | 100            |
| 3     | Hunter    | 300            |
| 4     | Wizard    | 600            |
| 5     | Champion  | 1,000          |
| 6     | Legend    | 1,500          |
