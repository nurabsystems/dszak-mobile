import { create } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const API = process.env.EXPO_PUBLIC_API_URL || 'https://dszaak-demo.onrender.com';

export const api = create({ baseURL: API });

export async function getToken(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return localStorage.getItem('auth_token');
  }
  return SecureStore.getItemAsync('auth_token');
}

export async function setToken(t: string) {
  if (Platform.OS === 'web') {
    localStorage.setItem('auth_token', t);
    return;
  }
  return SecureStore.setItemAsync('auth_token', t);
}

export async function clearToken() {
  if (Platform.OS === 'web') {
    localStorage.removeItem('auth_token');
    return;
  }
  return SecureStore.deleteItemAsync('auth_token');
}