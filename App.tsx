import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, Text } from 'react-native';
import { useEffect, useMemo, useState } from 'react';
import { ThemeSelector } from './src/components/ThemeSelector';
import { WeeklyPlan } from './src/components/WeeklyPlan';
import { FocusCard } from './src/components/FocusCard';
import { seedGoals } from './src/data/goals';
import { buildWeeklySchedule } from './src/utils/scheduleBuilder';
import { AppTheme, themes } from './src/data/themes';
import { registerDailyReminderNotifications } from './src/utils/notifications';

export default function App() {
  const [theme, setTheme] = useState<AppTheme>(themes.midnight);

  const schedule = useMemo(() => buildWeeklySchedule(seedGoals), []);

  useEffect(() => {
    void registerDailyReminderNotifications(schedule);
  }, [schedule]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}> 
      <StatusBar style={theme.statusBar} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>Flow Pilot</Text>
        <Text style={[styles.subtitle, { color: theme.secondaryText }]}> 
          A lightweight routine system to keep your goals moving without burnout.
        </Text>

        <ThemeSelector selectedTheme={theme.key} onThemeChange={setTheme} />

        <FocusCard
          theme={theme}
          title="Today\'s focus strategy"
          body="2 deep-work blocks + 1 low-energy block. Keep evenings intentional, not overloaded."
        />

        <WeeklyPlan schedule={schedule} theme={theme} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
  },
});
