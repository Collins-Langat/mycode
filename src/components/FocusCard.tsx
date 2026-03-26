import { StyleSheet, Text, View } from 'react-native';
import { AppTheme } from '../data/themes';

type FocusCardProps = {
  title: string;
  body: string;
  theme: AppTheme;
};

export function FocusCard({ title, body, theme }: FocusCardProps) {
  return (
    <View style={[styles.card, { backgroundColor: theme.cardBackground }]}> 
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.body, { color: theme.secondaryText }]}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
  },
});
