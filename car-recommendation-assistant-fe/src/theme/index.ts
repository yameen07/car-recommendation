import { MD3LightTheme as DefaultTheme, useTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0066CC',
    secondary: '#F0F2F5',
    tertiary: '#FF6B6B',
    surface: '#FFFFFF',
    background: '#F9FAFB',
  },
};

export type AppTheme = typeof theme;
export const useAppTheme = () => useTheme<AppTheme>();
