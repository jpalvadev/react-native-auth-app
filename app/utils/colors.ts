import { useColorScheme } from 'react-native';

export const COLORS = {
  light: {
    background: '#ffffff',
    backgroundDark: '#f5f5f5',
    input: '#f0f0f0',
    primary: '#582c96',
    placeholder: '#666666',
    text: '#000000',
    border: '#e0e0e0',
  },
  dark: {
    background: '#171630',
    backgroundDark: '#121124',
    input: '#1b1b32',
    primary: '#582c96',
    placeholder: '#878787',
    text: '#ffffff',
    border: '#333333',
  },
};

export const useThemeColors = () => {
  const colorScheme = useColorScheme() ?? 'light';
  return COLORS[colorScheme];
};
