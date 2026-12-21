import React, { useEffect, useState } from 'react';
import {
  View, Text, Button, StyleSheet, ScrollView,
} from 'react-native';
import { api } from '../api/client';

export default function ProgressScreen({ navigation }: any) {
  const [progress, setProgress] = useState<{ xp: number; attempts: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadProgress() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/api/v1/progress/mobile-demo', { timeout: 60000 });
      setProgress(res.data.progress);
    } catch (e: any) {
      setError(e?.message || 'Failed to load progress');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadProgress(); }, []);

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Progress</Text>

      {loading && <Text style={styles.text}>Loading...</Text>}
      {error && <Text style={styles.error}>Error: {error}</Text>}

      {!loading && !error && (
        <View style={styles.card}>
          <Text style={styles.text}>XP: {progress?.xp ?? 0}</Text>
          <Text style={styles.text}>Attempts: {progress?.attempts ?? 0}</Text>
        </View>
      )}

      <View style={styles.buttonSpacer}>
        <Button title="Refresh" onPress={loadProgress} />
      </View>
      <View style={styles.buttonSpacer}>
        <Button title="Back to Home" onPress={() => navigation.navigate('Home')} />
      </View>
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
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  text: { fontSize: 18, marginBottom: 8 },
  card: {
    width: '100%', maxWidth: 320, padding: 16,
    backgroundColor: '#e8f4f1', borderRadius: 8, alignItems: 'center',
  },
  buttonSpacer: { width: '100%', maxWidth: 320, marginTop: 12 },
  error: { color: '#a00', marginBottom: 12 },
});