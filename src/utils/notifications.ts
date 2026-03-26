import * as Notifications from 'expo-notifications';
import { DayPlan } from './scheduleBuilder';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function registerDailyReminderNotifications(schedule: DayPlan[]) {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') {
    return;
  }

  const existing = await Notifications.getAllScheduledNotificationsAsync();
  if (existing.length > 0) {
    return;
  }

  await Promise.all(
    schedule.flatMap((dayPlan) =>
      dayPlan.blocks.slice(0, 1).map((block) =>
        Notifications.scheduleNotificationAsync({
          content: {
            title: `${dayPlan.day} focus block`,
            body: `${block.time} — ${block.task}`,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour: 9,
            minute: 0,
          },
        }),
      ),
    ),
  );
}
