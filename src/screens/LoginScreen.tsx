import React, { useState } from 'react';
import {
  View, Text, TextInput, Button, StyleSheet,
  ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { api, setToken } from '../api/client';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'pending' | 'failed'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function login() {
    setStatus('pending');
    setError(null);
    try {
      const res = await api.post('/api/v1/auth/login', { email }, { timeout: 60000 });
      await setToken(res.data.token);
      navigation.navigate('Home');
    } catch (e: any) {
      setStatus('failed');
      setError(e?.response?.data?.error || e?.message || 'Login failed');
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
        <Text style={styles.title}>DSZak Login (Demo)</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
        />
        <Button
          title={status === 'pending' ? 'Signing in...' : 'Sign In'}
          onPress={login}
          disabled={status === 'pending' || !email.trim()}
        />
        {status === 'failed' && <Text style={styles.error}>{error}</Text>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1, justifyContent: 'center', alignItems: 'center',
    padding: 24, paddingBottom: 80,
  },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 16 },
  input: {
    width: '100%', maxWidth: 320, borderWidth: 1, borderColor: '#ccc',
    padding: 12, borderRadius: 8, marginBottom: 12,
  },
  error: { color: '#a00', marginTop: 12 },
});