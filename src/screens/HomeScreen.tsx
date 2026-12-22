import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import * as Notifications from 'expo-notifications';

export default function HomeScreen({ navigation }: any) {
  const [pushToken, setPushToken] = useState<string | null>(null);
  const [pushStatus, setPushStatus] = useState<string>('');

  async function enableNotifications() {
    if (Platform.OS === 'web') {
      setPushStatus('Push notifications are available on the mobile app (development build).');
      return;
    }

    // Expo Go: StoreClient environment
    const isExpoGo =
      Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

    if (isExpoGo && Platform.OS === 'android') {
      setPushStatus(
        'Remote push requires a development build (EAS). Expo Go on Android SDK 53+ does not support remote notifications.'
      );
      return;
    }

    try {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        setPushStatus('Permission denied');
        return;
      }

      const token = await Notifications.getExpoPushTokenAsync();
      setPushToken(token.data);
      setPushStatus('Notifications enabled');
      console.log('Expo push token:', token.data);
    } catch (e: any) {
      console.error('Notification error:', e);
      setPushStatus('Failed: ' + (e?.message || 'unknown'));
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>DSZak Mobile Demo</Text>
      <Text style={styles.subtitle}>Shared API • Math • Sync</Text>

      <View style={styles.buttonSpacer}>
        <Button title="Start Quiz" onPress={() => navigation.navigate('Quiz')} />
      </View>

      <View style={styles.buttonSpacer}>
        <Button title="View Progress" onPress={() => navigation.navigate('Progress')} />
      </View>

      <View style={styles.buttonSpacer}>
        <Button title="Enable Notifications" onPress={enableNotifications} />
      </View>

      {!!pushStatus && <Text style={styles.small}>{pushStatus}</Text>}
      {pushToken && (
        <Text style={styles.small}>Push token: {pushToken.slice(0, 24)}...</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    paddingBottom: 80,
  },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#555', marginBottom: 24 },
  buttonSpacer: { width: '100%', maxWidth: 320, marginBottom: 12 },
  small: { fontSize: 12, color: '#666', marginTop: 8, textAlign: 'center' },
});