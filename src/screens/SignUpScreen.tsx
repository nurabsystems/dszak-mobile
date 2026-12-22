import React, { useState } from 'react';
import {
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { api, setToken } from '../api/client';

export default function SignUpScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'pending' | 'failed'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function signup() {
    setStatus('pending');
    setError(null);
    try {
      const res = await api.post(
        '/api/v1/auth/signup',
        { email, name },
        { timeout: 60000 }
      );
      await setToken(res.data.token);
      navigation.replace('Home');
    } catch (e: any) {
      setStatus('failed');
      setError(e?.response?.data?.error || e?.message || 'Sign up failed');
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
        <Text style={styles.title}>Create Account</Text>

        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />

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
          title={status === 'pending' ? 'Creating...' : 'Sign Up'}
          onPress={signup}
          disabled={status === 'pending' || !email.trim()}
        />

        {status === 'failed' && <Text style={styles.error}>{error}</Text>}

        <Text
          style={styles.link}
          onPress={() => navigation.navigate('Login')}
        >
          Already have an account? Sign in
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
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
  title: { fontSize: 22, fontWeight: '700', marginBottom: 18 },
  input: {
    width: '100%',
    maxWidth: 320,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  error: { color: '#a00', marginTop: 12 },
  link: { color: '#007bff', marginTop: 16 },
});