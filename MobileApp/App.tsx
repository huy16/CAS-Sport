import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';
import { Theme } from './src/constants/Theme';

export default function App() {
  return (
    <SafeAreaProvider style={{ flex: 1, backgroundColor: Theme.colors.background }}>
      <StatusBar style="light" />
      <RootNavigator />
    </SafeAreaProvider>
  );
}
