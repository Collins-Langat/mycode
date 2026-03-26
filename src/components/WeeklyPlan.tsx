import { StyleSheet, Text, View } from 'react-native';
import { DayPlan } from '../utils/scheduleBuilder';
import { AppTheme } from '../data/themes';

type WeeklyPlanProps = {
  schedule: DayPlan[];
  theme: AppTheme;
};

export function WeeklyPlan({ schedule, theme }: WeeklyPlanProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={[styles.heading, { color: theme.text }]}>Your weekly balance map</Text>
      {schedule.map((day) => (
        <View key={day.day} style={[styles.dayCard, { backgroundColor: theme.cardBackground }]}> 
          <Text style={[styles.dayTitle, { color: theme.text }]}>{day.day}</Text>
          {day.blocks.map((block) => (
            <View key={`${day.day}-${block.time}-${block.task}`} style={styles.blockRow}>
              <Text style={[styles.time, { color: theme.secondaryText }]}>{block.time}</Text>
              <Text style={[styles.task, { color: theme.text }]}>{block.task}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
  },
  dayCard: {
    borderRadius: 14,
    padding: 14,
    gap: 8,
  },
  dayTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  blockRow: {
    flexDirection: 'row',
    gap: 12,
  },
  time: {
    width: 78,
    fontWeight: '600',
    fontSize: 13,
  },
  task: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
});
