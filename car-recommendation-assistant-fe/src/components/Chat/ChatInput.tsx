import React, { useState } from 'react';
import { View, StyleSheet, TextInput } from 'react-native';
import { IconButton, useTheme } from 'react-native-paper';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
  const [text, setText] = useState('');
  const theme = useTheme();

  const handleSend = () => {
    if (text.trim()) {
      onSend(text.trim());
      setText('');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.outlineVariant }]}>
      <TextInput
        style={[styles.input, { color: theme.colors.onSurface }]}
        placeholder="Type a message..."
        placeholderTextColor={theme.colors.onSurfaceDisabled}
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleSend}
        editable={!disabled}
      />
      <IconButton
        icon="send"
        mode="contained"
        disabled={!text.trim() || disabled}
        onPress={handleSend}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
  },
});
