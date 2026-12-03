import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

/** Reminder setting: 'off' or a "HH:MM" time. */
export const reminderTimes = ['off', '08:00', '12:30', '19:00', '21:00'] as const;

let handlerSet = false;

/**
 * Replace any scheduled reminder with one daily reminder at the chosen time.
 * Returns false if the user hasn't allowed notifications.
 */
export async function applyReminder(value: string): Promise<boolean> {
  if (Platform.OS === 'web') return true;
  if (!handlerSet) {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
    });
    handlerSet = true;
  }
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (value === 'off') return true;
  const current = await Notifications.getPermissionsAsync();
  let granted = current.granted;
  if (!granted && current.canAskAgain) granted = (await Notifications.requestPermissionsAsync()).granted;
  if (!granted) return false;
  const [hour, minute] = value.split(':').map(Number);
  await Notifications.scheduleNotificationAsync({
    content: { title: 'Bayes Watch', body: 'A few cards are fading. Five minutes in the Gym keeps them sharp.' },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute },
  });
  return true;
}
