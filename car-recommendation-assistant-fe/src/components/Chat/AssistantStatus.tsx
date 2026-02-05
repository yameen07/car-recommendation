import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, ActivityIndicator, useTheme } from 'react-native-paper';

interface AssistantStatusProps {
  status: 'IDLE' | 'THINKING' | 'RECOMMENDING';
}

export const AssistantStatus: React.FC<AssistantStatusProps> = ({ status }) => {
  const theme = useTheme();
  
  if (status === 'IDLE') return null;

  return (
    <View style={styles.container}>
      <ActivityIndicator size="small" color={theme.colors.primary} />
      <Text variant="labelMedium" style={{ marginLeft: 8, color: theme.colors.outline }}>
        {status === 'THINKING' ? 'Thinking...' : 'Finding best cars...'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    paddingLeft: 16,
  },
});
