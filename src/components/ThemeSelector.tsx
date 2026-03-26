import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppTheme, ThemeKey, themes } from '../data/themes';

type ThemeSelectorProps = {
  selectedTheme: ThemeKey;
  onThemeChange: (theme: AppTheme) => void;
};

export function ThemeSelector({ selectedTheme, onThemeChange }: ThemeSelectorProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Theme</Text>
      <View style={styles.row}>
        {Object.values(themes).map((theme) => {
          const isActive = selectedTheme === theme.key;
          return (
            <Pressable
              key={theme.key}
              onPress={() => onThemeChange(theme)}
              style={[styles.pill, { backgroundColor: isActive ? theme.accent : '#E8EAF2' }]}
            >
              <Text style={[styles.pillText, { color: isActive ? '#FFFFFF' : '#253046' }]}>{theme.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: '#677086',
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  pill: {
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
