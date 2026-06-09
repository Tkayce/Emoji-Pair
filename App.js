import { useState } from 'react';
import { Text, View } from 'react-native';
import 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GameProvider } from './src/context/GameContext';
import AppNavigator from './src/navigation/AppNavigator';

function LoadingScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0F0A1E' }}>
      <Text style={{ color: '#F5F3FF', fontSize: 18 }}>Loading...</Text>
    </View>
  );
}

export default function App() {
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState(null);

  if (hasError) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0F0A1E', padding: 20 }}>
        <Text style={{ color: '#F5F3FF', fontSize: 16, marginBottom: 10, fontWeight: 'bold' }}>
          ⚠️ Error
        </Text>
        <Text style={{ color: '#A78BFA', fontSize: 12, textAlign: 'center' }}>
          {error?.message || 'Something went wrong'}
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <GameProvider>
        <AppNavigator fallback={<LoadingScreen />} />
      </GameProvider>
    </SafeAreaProvider>
  );
}
