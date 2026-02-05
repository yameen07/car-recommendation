import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ChatScreen } from '../src/screens/ChatScreen';
import { theme } from '../src/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <ChatScreen />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
