import React from 'react';
import { View, StyleSheet, Text as NativeText } from 'react-native';
import { Surface, Text, useTheme } from 'react-native-paper';
import { ChatMessage } from '../../models/types';
import { useAppTheme } from '../../theme';

interface ChatBubbleProps {
  message: ChatMessage;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const theme = useAppTheme();
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';

  if (isSystem) {
      return (
          <View style={styles.systemContainer}>
              <Text variant="bodySmall" style={{ color: theme.colors.error }}>{message.content}</Text>
          </View>
      )
  }

  return (
    <View style={[
      styles.container,
      isUser ? styles.containerUser : styles.containerAssistant
    ]}>
      <Surface
        style={[
          styles.bubble,
          isUser ? { backgroundColor: theme.colors.primary } : { backgroundColor: theme.colors.surfaceVariant }
        ]}
        elevation={1}
      >
        <Text 
            variant="bodyMedium" 
            style={[
                styles.text, 
                isUser ? { color: '#fff' } : { color: theme.colors.onSurface } 
            ]}
        >
          {message.content}
        </Text>
      </Surface>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
    paddingHorizontal: 16,
    width: '100%',
    flexDirection: 'row',
  },
  containerUser: {
    justifyContent: 'flex-end',
  },
  containerAssistant: {
    justifyContent: 'flex-start',
  },
  systemContainer: {
      alignItems: 'center',
      padding: 10
  },
  bubble: {
    padding: 12,
    borderRadius: 16,
    maxWidth: '80%',
    borderBottomRightRadius: 2, 
  },
  text: {
      lineHeight: 20
  }
});
