export type ThemeKey = 'midnight' | 'sunrise' | 'forest';

export type AppTheme = {
  key: ThemeKey;
  label: string;
  background: string;
  cardBackground: string;
  text: string;
  secondaryText: string;
  accent: string;
  statusBar: 'light' | 'dark';
};

export const themes: Record<ThemeKey, AppTheme> = {
  midnight: {
    key: 'midnight',
    label: 'Midnight',
    background: '#0F1424',
    cardBackground: '#1A2238',
    text: '#F5F7FF',
    secondaryText: '#B8C3E2',
    accent: '#5B8CFF',
    statusBar: 'light',
  },
  sunrise: {
    key: 'sunrise',
    label: 'Sunrise',
    background: '#FFF7F2',
    cardBackground: '#FFFFFF',
    text: '#2C1C12',
    secondaryText: '#7C5A49',
    accent: '#F58B54',
    statusBar: 'dark',
  },
  forest: {
    key: 'forest',
    label: 'Forest',
    background: '#EDF5EF',
    cardBackground: '#FFFFFF',
    text: '#14371F',
    secondaryText: '#3E6651',
    accent: '#2F9A62',
    statusBar: 'dark',
  },
};
