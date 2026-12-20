import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

// Show notifications even while the app is open
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function ensureNotificationPermission() {
  // Creating the Android channel can fail in Expo Go, so a failure here must not stop the rest
  if (Platform.OS === 'android') {
    try {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    } catch (e) {
      console.log('Channel setup skipped:', e.message);
    }
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.status === 'granted') return true;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.status === 'granted';
}

// A confirmation now and a delivery update after 10 seconds (demo)
export async function notifyOrderPlaced(total) {
  try {
    if (!(await ensureNotificationPermission())) return;
    await Notifications.scheduleNotificationAsync({
      content: { title: 'Order placed', body: `Your order of ₹${total.toLocaleString('en-IN')} is confirmed.` },
      trigger: null,
    });
    await Notifications.scheduleNotificationAsync({
      content: { title: 'Out for delivery', body: 'Your ShopEasy order is on the way.' },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 10 },
    });
  } catch (e) {
    console.log('Notification error:', e.message);
  }
}
