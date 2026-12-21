import * as Notifications from 'expo-notifications';

export async function registerForPush(): Promise<string | null> {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') return null;
  const token = await Notifications.getExpoPushTokenAsync();
  console.log('Expo push token:', token.data);
  return token.data;
}