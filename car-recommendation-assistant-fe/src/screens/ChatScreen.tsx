import React, { useEffect } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { useTheme, Text } from 'react-native-paper';
import { ChatList } from '../components/Chat/ChatList';
import { ChatInput } from '../components/Chat/ChatInput';
import { AssistantStatus } from '../components/Chat/AssistantStatus';
import { useCarAdvisor } from '../hooks/useCarAdvisor';

export const ChatScreen: React.FC = () => {
  const { messages, status, sendMessage, startSession } = useCarAdvisor();
  const theme = useTheme();

  useEffect(() => {
    startSession();
  }, [startSession]);


  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <View style={styles.header}>
            <Text variant="headlineSmall" style={{ fontWeight: 'bold', color: theme.colors.primary }}>Car Advisor</Text>
        </View>

        <View style={styles.listContainer}>
          <ChatList messages={messages} onOptionPress={sendMessage} />
        </View>

        <AssistantStatus status={status} />
        <ChatInput onSend={sendMessage} disabled={status === 'THINKING'} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
      backgroundColor: '#fff',
      alignItems: 'center'
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 0, 
  },
});
