import React, { useState } from 'react';
import {
  View, Text, TextInput, Button, StyleSheet,
  ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { api } from '../api/client';
import { newIdemKey } from '../utils/idempotency';
import MathView from '../components/MathView';

export default function QuizScreen() {
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'pending' | 'saved' | 'failed'>('idle');
  const [idemKey] = useState(newIdemKey());

  async function sendAttempt() {
    setStatus('pending');
    setError(null);
    setResult(null);
    try {
      const res = await api.post(
        '/api/v1/attempts',
        { questionId: 'Q-ALG-0001', mode: 'typed', answer, userId: 'mobile-demo' },
        { headers: { 'Idempotency-Key': idemKey }, timeout: 60000 }
      );
      setResult(res.data);
      setStatus('saved');
    } catch (e: any) {
      console.error('Attempt error:', e?.message, e?.response?.data);
      setError(e?.response?.data?.error || e?.message || 'Request failed');
      setStatus('failed');
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Question Q-ALG-0001</Text>
        <Text style={styles.prompt}>Simplify: x^2 + 2x + 1</Text>

        <MathView latex="x^2 + 2x + 1" />

        <TextInput
          style={styles.input}
          placeholder="Enter answer e.g. (x+1)^2"
          value={answer}
          onChangeText={setAnswer}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Button
          title={status === 'pending' ? 'Submitting...' : 'Submit'}
          onPress={sendAttempt}
          disabled={status === 'pending' || !answer.trim()}
        />

        {status !== 'idle' && <Text style={styles.status}>Sync: {status}</Text>}

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>Error: {error}</Text>
            <Text style={styles.hint}>Backend may take 30–50s to wake. Try again.</Text>
          </View>
        )}

        {result && (
          <View style={styles.result}>
            <Text style={styles.resultText}>{result.message}</Text>
            <Text style={styles.resultText}>
              XP: {result.progress?.xp} • Attempts: {result.progress?.attempts}
            </Text>
            {result.deduplicated && (
              <Text style={styles.resultText}>Deduplicated: true</Text>
            )}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 20, paddingBottom: 100, flexGrow: 1 },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 6 },
  prompt: { fontSize: 16, marginBottom: 8 },
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 12,
    borderRadius: 8, marginBottom: 12, backgroundColor: '#fff',
  },
  status: { marginTop: 12, color: '#555' },
  errorBox: { marginTop: 12, padding: 12, backgroundColor: '#fdecea', borderRadius: 8 },
  errorText: { color: '#a00', fontWeight: '600' },
  hint: { color: '#555', marginTop: 6, fontSize: 12 },
  result: { marginTop: 16, padding: 12, backgroundColor: '#e8f4f1', borderRadius: 8 },
  resultText: { color: '#124a3b' },
});